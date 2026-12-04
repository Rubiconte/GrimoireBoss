// Builds the macOS zips from Windows, where electron-builder refuses to.
// Takes the official Electron macOS zip (downloaded by @electron/get, checksum
// verified) and edits it in place with 7-Zip, so the symlinks inside the
// frameworks stay intact:
//   - adds the grimoire (app.asar from the Windows build) and its icon,
//   - renames the app in Info.plist and on disk.
// The result is unsigned: on the Mac, run once
//   xattr -cr "<app>" && codesign --force --deep --sign - "<app>"
// Usage: node scripts/assemble-mac.cjs   (after npm run build:exe)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');
const { downloadArtifact } = require('@electron/get');

const ROOT = path.join(__dirname, '..');
const NAME = 'Grimoire du Monde des Douze';
const BUNDLE_ID = 'com.grimoire.mondedesdouze';
const VERSION = require('../package.json').version;
const ELECTRON = require('electron/package.json').version;
const ASAR = path.join(ROOT, 'release', 'win-unpacked', 'resources', 'app.asar');
const SEVEN = path.join(os.homedir(), 'AppData', 'Local', 'electron-builder', 'Cache', '7zip@1.0.0');

function find7za() {
  for (const d of fs.readdirSync(SEVEN)) {
    const p = path.join(SEVEN, d, 'bin', '7za.exe');
    if (fs.existsSync(p)) return p;
  }
  throw new Error('7za.exe introuvable (lancer npm run build:exe une fois)');
}
const seven = find7za();
const z = (args, cwd) => execFileSync(seven, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] }).toString();

/** .icns from PNGs (ic07 128, ic08 256, ic09 512, ic10 1024 = 512@2x). */
async function makeIcns(src, out) {
  const parts = [];
  for (const [type, size] of [['ic07', 128], ['ic08', 256], ['ic09', 512], ['ic10', 1024]]) {
    const png = await sharp(src).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    const head = Buffer.alloc(8);
    head.write(type, 0, 'ascii');
    head.writeUInt32BE(png.length + 8, 4);
    parts.push(head, png);
  }
  const body = Buffer.concat(parts);
  const head = Buffer.alloc(8);
  head.write('icns', 0, 'ascii');
  head.writeUInt32BE(body.length + 8, 4);
  fs.writeFileSync(out, Buffer.concat([head, body]));
}

function setPlist(xml, key, value) {
  const re = new RegExp(`(<key>${key}</key>\\s*<string>)[^<]*(</string>)`);
  if (re.test(xml)) return xml.replace(re, `$1${value}$2`);
  return xml.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${key}</key>\n\t<string>${value}</string>\n</dict>\n</plist>\n`);
}

(async () => {
  if (!fs.existsSync(ASAR)) throw new Error('Lancer npm run build:exe d\'abord (app.asar manquant)');
  for (const arch of ['arm64', 'x64']) {
    const src = await downloadArtifact({ version: ELECTRON, artifactName: 'electron', platform: 'darwin', arch });
    const out = path.join(ROOT, 'release', `Grimoire-du-Monde-des-Douze-mac-${arch}.zip`);
    fs.copyFileSync(src, out);

    const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'grimoire-mac-'));
    const contents = path.join(stage, 'Electron.app', 'Contents');
    fs.mkdirSync(path.join(contents, 'Resources'), { recursive: true });

    z(['e', out, 'Electron.app/Contents/Info.plist', `-o${contents}`, '-y']);
    let plist = fs.readFileSync(path.join(contents, 'Info.plist'), 'utf8');
    for (const [k, v] of [
      ['CFBundleName', NAME],
      ['CFBundleDisplayName', NAME],
      ['CFBundleIdentifier', BUNDLE_ID],
      ['CFBundleIconFile', 'grimoire.icns'],
      ['CFBundleShortVersionString', VERSION],
      ['CFBundleVersion', VERSION],
      ['LSApplicationCategoryType', 'public.app-category.books'],
    ]) plist = setPlist(plist, k, v);
    fs.writeFileSync(path.join(contents, 'Info.plist'), plist);

    fs.copyFileSync(ASAR, path.join(contents, 'Resources', 'app.asar'));
    await makeIcns(path.join(ROOT, 'build', 'icon.png'), path.join(contents, 'Resources', 'grimoire.icns'));

    z(['d', out, 'Electron.app/Contents/Resources/default_app.asar']);
    z(['a', '-tzip', out, 'Electron.app'], stage);
    z(['rn', out, 'Electron.app', `${NAME}.app`]);
    fs.rmSync(stage, { recursive: true, force: true });

    const list = z(['l', out]).split('\\').join('/');
    const ok = list.includes(`${NAME}.app/Contents/Resources/app.asar`) && !list.includes('Electron.app/');
    console.log(arch, ok ? 'OK' : 'VÉRIFIER', out, fs.statSync(out).size);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
