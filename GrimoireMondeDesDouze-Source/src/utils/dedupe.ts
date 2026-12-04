// Removes paragraphs/chronicles that only repeat what an earlier one already
// says (the wiki enrichment scripts sometimes merged the same fact twice).

const STOP = new Set([
  'dans', 'avec', 'pour', 'sont', 'était', 'etait', 'cette', 'leur', 'leurs',
  'mais', 'plus', 'tout', 'tous', 'elle', 'elles', 'qui', 'que', 'dont', 'avait',
  'être', 'etre', 'comme', 'aussi', 'entre', 'sous', 'vers', 'après', 'apres',
]);

function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !STOP.has(w));
}

/** Share of `text`'s significant words already present in `seen`. */
function containment(text: string, seen: Set<string>): number {
  const w = [...new Set(words(text))];
  if (w.length < 5) return 0;
  return w.filter((x) => seen.has(x)).length / w.length;
}

export function dedupeParagraphs(text: string, threshold = 0.8): string {
  const paras = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  if (paras.length < 2) return text;
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const p of paras) {
    if (kept.length && containment(p, seen) >= threshold) continue;
    kept.push(p);
    for (const w of words(p)) seen.add(w);
  }
  return kept.join('\n\n');
}

/** Drops items whose text is already almost fully told by an earlier item. */
export function dedupeItems<T>(
  items: T[],
  getText: (item: T) => string,
  threshold = 0.9
): T[] {
  const kept: Array<{ item: T; words: Set<string> }> = [];
  for (const item of items) {
    const text = getText(item);
    const dup = kept.some(({ words: w }) => containment(text, w) >= threshold);
    if (!dup) kept.push({ item, words: new Set(words(text)) });
  }
  return kept.map((k) => k.item);
}
