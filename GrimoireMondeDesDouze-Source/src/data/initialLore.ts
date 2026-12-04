import { Character, GrimoireData } from '../types/lore';
import dofusCodex from './dofusCodex.json';
import dofusWikiExtraRaw from './dofusWikiExtra.json';
import { DOFUS_SEEDS, DofusSeed } from './dofusEggs';
import { MYTHIC_SEEDS as BASE_MYTHIC_SEEDS } from './mythicFigures';
import { MAIN_QUEST_SEEDS } from './mainQuestFigures';
import { MISSING_FIGURE_SEEDS } from './missingFigures';
import { FACTION_LINKS, PANTHEON_SEEDS } from './pantheonFactions';

const MYTHIC_SEEDS = [...BASE_MYTHIC_SEEDS, ...MAIN_QUEST_SEEDS, ...MISSING_FIGURE_SEEDS, ...PANTHEON_SEEDS];
import { dedupeItems, dedupeParagraphs } from '../utils/dedupe';
import { cleanIdentity } from '../utils/dossier';
import dossiersRaw from './dossiers.json';
import { DROP_RELATIONS, REVISIONS, type Revision } from './revisions';
import { AUDIT_REVISIONS } from './auditRevisions';

/**
 * Hand-written identity cards (dossiers.json) that replace the scraped
 * fields. relationLabels: targetId -> new label, or null to drop the link.
 */
interface DossierOverride {
  faction?: string;
  origin?: string;
  firstAppearance?: string;
  traits?: string[];
  quote?: string;
  summary?: string;
  chroniclerNote?: string;
  relationLabels?: Record<string, string | null>;
  /** [from, to] sentence fixes applied to bio, quote, note and chronicles. */
  textFixes?: Array<[string, string]>;
}

function fixText(text: string, fixes: Array<[string, string]>): string {
  let out = text;
  for (const [from, to] of fixes) out = out.split(from).join(to);
  if (!fixes.length) return text;
  return out.replace(/\n{3,}/g, '\n\n').replace(/ {2,}/g, ' ').trim();
}

const dossiers = dossiersRaw as unknown as Record<string, DossierOverride>;

function applyDossier(c: Character): Character {
  const d = dossiers[c.id];
  if (!d) return c;
  const { relationLabels, textFixes, ...fields } = d;
  const fx = textFixes ?? [];
  return {
    ...c,
    summary: fixText(c.summary, fx),
    quote: fixText(c.quote, fx),
    chroniclerNote: fixText(c.chroniclerNote, fx),
    storyEntries: c.storyEntries.map((e) => ({
      ...e,
      description: fixText(e.description, fx),
    })),
    ...fields,
    relations: relationLabels
      ? (c.relations
          .map((r) => {
            if (!(r.targetId in relationLabels)) return r;
            const label = relationLabels[r.targetId];
            return label ? { ...r, label } : null;
          })
          .filter(Boolean) as Character['relations'])
      : c.relations,
  };
}

/** Lore-reviewed rewrites (revisions.ts) replace whole fields. */
function applyRevision(c: Character): Character {
  const base = REVISIONS[c.id];
  const audit = AUDIT_REVISIONS[c.id];
  if (!base && !audit) return c;
  // The audit rewrite wins field by field; the base revision's text fixes
  // were written for the old text, so they are dropped when the audit applies.
  const r: Revision = audit ? { ...base, ...audit, textFixes: audit.textFixes } : base!;
  const { storyEntries, relations, textFixes, ...fields } = r;
  const fx = (t: string) => (textFixes ?? []).reduce((acc, [a, b]) => acc.split(a).join(b), t);
  const out: Character = {
    ...c,
    ...fields,
    storyEntries: storyEntries
      ? storyEntries.map((e, i) => ({
          id: `${c.id}-rev${i + 1}`,
          unlockLevel: c.storyEntries[i]?.unlockLevel ?? c.storyEntries[c.storyEntries.length - 1]?.unlockLevel,
          ...e,
        }))
      : c.storyEntries,
    relations: relations
      ? (relations
          .map((x) => {
            const targetId = idByLowerName.get(x.targetName.toLowerCase());
            if (!targetId || targetId === c.id) return null;
            return { targetId, label: x.label, kind: x.kind };
          })
          .filter(Boolean) as Character['relations'])
      : c.relations,
  };
  if (!textFixes?.length) return out;
  return {
    ...out,
    epithet: fx(out.epithet),
    summary: fx(out.summary),
    quote: fx(out.quote),
    chroniclerNote: fx(out.chroniclerNote),
    storyEntries: out.storyEntries.map((e) => ({
      ...e,
      chapter: fx(e.chapter),
      title: fx(e.title),
      description: fx(e.description),
    })),
  };
}

const dofusWikiExtra = dofusWikiExtraRaw as Record<
  string,
  { inGameNote?: string; wikiExtraPara?: string }
>;

const baseData = dofusCodex as GrimoireData;

// Avoid duplicating any character already in baseData by lowercase name
const mythicLowerNames = new Set(
  MYTHIC_SEEDS.map((m) => m.name.trim().toLowerCase())
);
const filteredBaseChars = baseData.characters.filter(
  (c) => !mythicLowerNames.has(c.name.trim().toLowerCase())
);

// Pre-register all entities (Dofus + Mythic Dragons/Legends + Base NPCs/Bosses) so relations resolve across all 222 entries!
const allStubs: Array<{ id: string; name: string }> = [
  ...DOFUS_SEEDS.map((d) => ({ id: d.id, name: d.name })),
  ...MYTHIC_SEEDS.map((m) => ({ id: m.id, name: m.name })),
  ...filteredBaseChars.map((c) => ({ id: c.id, name: c.name })),
];

const idByLowerName = new Map<string, string>();
for (const s of allStubs) {
  idByLowerName.set(s.name.trim().toLowerCase(), s.id);
}
// Pantheon sheets link to each other by id (e.g. 'god-sadida').
for (const s of PANTHEON_SEEDS) idByLowerName.set(s.id, s.id);

function resolveSeeds(seeds: DofusSeed[]): Character[] {
  return seeds.map((seed) => {
    const { relationNames, ...rest } = seed;
    const relations = relationNames
      .map((r) => {
        const targetId = idByLowerName.get(r.targetName.toLowerCase());
        if (!targetId || targetId === seed.id) return null;
        return { targetId, label: r.label, kind: r.kind };
      })
      .filter(Boolean) as Character['relations'];

    const extra = dofusWikiExtra[seed.id];
    const enrichedSummary =
      extra?.wikiExtraPara &&
      extra.wikiExtraPara.length > 85 &&
      !rest.summary.includes(extra.wikiExtraPara.slice(0, 40))
        ? `${rest.summary}\n\n${extra.wikiExtraPara}`
        : rest.summary;

    const chroniclerNote =
      rest.chroniclerNote ||
      (extra?.inGameNote && extra.inGameNote.length > 25
        ? extra.inGameNote
        : '');

    return {
      ...rest,
      summary: enrichedSummary,
      chroniclerNote,
      relations,
    };
  });
}

const resolvedDofus = resolveSeeds(DOFUS_SEEDS);
const resolvedMythic = resolveSeeds(MYTHIC_SEEDS);

const droppedRelations = new Set(
  DROP_RELATIONS.map(([a, b]) => `${idByLowerName.get(a.toLowerCase())}>${idByLowerName.get(b.toLowerCase())}`)
);

// Codex sheets of month Protectors join the Panthéon's "Les Protecteurs"
// chapter (they stay listed with the quest NPCs too).
const CODEX_PROTECTORS = new Set(['jiva', 'silvosse', 'brumaire', 'djaul']);

function asProtector(c: Character): Character {
  if (!CODEX_PROTECTORS.has(c.name.trim().toLowerCase())) return c;
  return {
    ...c,
    category: 'pantheon',
    arc: 'Les Protecteurs',
    alsoInQuests: c.category === 'quete' || c.alsoInQuests,
    faction: 'Protecteurs des Mois',
    relations: c.relations.some((r) => r.targetId === 'fac-protecteurs')
      ? c.relations
      : [...c.relations, { targetId: 'fac-protecteurs', label: 'Protecteurs des Mois', kind: 'ally' }],
  };
}

function factionIdFor(c: Character): string | undefined {
  if (c.category === 'pantheon' || !c.faction) return undefined;
  return FACTION_LINKS.find(([re]) => re.test(c.faction))?.[1];
}

// Base entries replaced by a mythic sheet of the same name: point their relations to that sheet.
const replacedIds = new Map(
  baseData.characters
    .filter((c) => mythicLowerNames.has(c.name.trim().toLowerCase()))
    .map((c) => [c.id, resolvedMythic.find((m) => m.name.trim().toLowerCase() === c.name.trim().toLowerCase())?.id ?? c.id])
);

const assembled: Character[] = [...resolvedDofus, ...resolvedMythic, ...filteredBaseChars].map(
  (raw) => {
    const c = asProtector(cleanIdentity(applyRevision(applyDossier(raw))));
    return {
      ...c,
      factionId: factionIdFor(c),
      relations: c.relations
        .map((r) => (replacedIds.has(r.targetId) ? { ...r, targetId: replacedIds.get(r.targetId)! } : r))
        .filter((r) => r.targetId !== c.id && !droppedRelations.has(`${c.id}>${r.targetId}`))
        .filter((r, i, all) => all.findIndex((o) => o.targetId === r.targetId) === i),
      summary: dedupeParagraphs(c.summary),
      storyEntries: dedupeItems(c.storyEntries, (e) => `${e.title} ${e.description}`),
    };
  }
);

// Protectors read in calendar order, Javian → Descendre, then Ménalt
// (the former Martalo protector). They sit together where the first one was.
const MONTH_ORDER = [
  'jiva', 'silvosse', 'ulgrude', 'silouate', 'rosal', 'sumens',
  'hécate', 'pouchecot', 'raval', 'maïmane', 'brumaire', 'djaul', 'ménalt',
];
{
  const rank = (c: Character) => MONTH_ORDER.indexOf(c.name.trim().toLowerCase());
  const isProtector = (c: Character) => c.arc === 'Les Protecteurs' && rank(c) >= 0;
  const at = assembled.findIndex(isProtector);
  const protectors = assembled.filter(isProtector).sort((a, b) => rank(a) - rank(b));
  const rest = assembled.filter((c) => !isProtector(c));
  rest.splice(at, 0, ...protectors);
  assembled.splice(0, assembled.length, ...rest);
}

// A god or faction page lists the sheets that name it as their affiliation.
for (const page of assembled) {
  if (page.category !== 'pantheon') continue;
  const known = new Set(page.relations.map((r) => r.targetId));
  const members = assembled.filter(
    (c) => c.factionId === page.id && c.category !== 'dofus' && !known.has(c.id)
  );
  for (const m of members.slice(0, 8)) {
    page.relations.push({
      targetId: m.id,
      label: page.arc === 'Les Dieux' ? 'Placé sous sa tutelle' : 'Membre',
      kind: 'ally',
    });
  }
}

// Back-links: a sheet cited by a god or a faction points back to that page.
const byId = new Map(assembled.map((c) => [c.id, c]));
for (const page of assembled) {
  if (page.category !== 'pantheon') continue;
  for (const rel of page.relations) {
    const target = byId.get(rel.targetId);
    if (!target || target.category === 'pantheon') continue;
    if (target.relations.some((r) => r.targetId === page.id)) continue;
    target.relations.push({
      targetId: page.id,
      label:
        page.arc === 'Les Dieux'
          ? 'Divinité liée'
          : page.arc === 'Les Protecteurs'
            ? 'Protecteur lié'
            : 'Faction liée',
      kind: rel.kind === 'family' ? 'family' : rel.kind,
    });
  }
}

export const INITIAL_GRIMOIRE: GrimoireData = {
  meta: {
    title: 'Grimoire du Monde des Douze',
    subtitle: 'Des Six Dofus Primordiaux aux Ombres de l’Éliocalypse',
    author: 'Rubicon Bwork Mage',
    epigraph:
      '« De la chute de Bolgrot en l’An 130 jusqu’aux tourments de l’Éliocalypse, voici consignées les légendes des Dofus, des Dragons, des héros et des tyrans qui ont façonné notre monde. »',
  },
  characters: assembled,
};
