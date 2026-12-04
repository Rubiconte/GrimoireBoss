import { Character, CharacterStatus, STATUS_LABELS } from '../types/lore';

const FACTION_STATUS: Record<CharacterStatus, string> = {
  vivant: 'Active',
  disparu: 'Dissoute',
  decede: 'Anéantie',
  legendaire: 'Légendaire',
  incertain: 'Incertaine',
};

const GOD_STATUS: Record<CharacterStatus, string> = {
  vivant: 'Divinité',
  disparu: 'Divinité oubliée',
  decede: 'Divinité déchue',
  legendaire: 'Divinité',
  incertain: 'Divinité mystérieuse',
};

/** Status wording that fits people, gods and organisations alike. */
export function statusLabel(c: Character): string {
  if (c.category === 'pantheon' && c.arc !== 'Les Protecteurs') {
    return (c.arc === 'Les Dieux' ? GOD_STATUS : FACTION_STATUS)[c.status];
  }
  return STATUS_LABELS[c.status];
}

// The scraped data filled some identity fields with game metadata (quest
// levels, "Lié aux quêtes", "Monde des Douze"...). These helpers keep the
// identity card readable as a grimoire page rather than a game database.

const GENERIC_PLACE = /^(monde des douze|dofus primordiaux|inconnue?|non renseignée)$/i;
const GAME_TRAIT = /niv\.|lié aux quêtes|^monde des douze$|^dofus primordiaux$|donjon niv/i;

export function cleanIdentity(c: Character): Character {
  const rawFaction = c.faction.replace(/^\[\[\s*|\s*\]\]$/g, '').trim();
  const faction = GENERIC_PLACE.test(rawFaction) ? '' : rawFaction;
  const origin = GENERIC_PLACE.test(c.origin.trim()) ? '' : c.origin.trim();
  const first = c.firstAppearance.trim();
  const firstAppearance =
    /\(niv\./i.test(first) || GENERIC_PLACE.test(first) || first === c.dungeon
      ? ''
      : first;
  // The page already titles this block "Note en marge de Rubicon".
  const chroniclerNote = c.chroniclerNote.replace(/^\s*note en marge\s*:\s*/i, '');
  return {
    ...c,
    chroniclerNote: chroniclerNote.charAt(0).toUpperCase() + chroniclerNote.slice(1),
    faction,
    origin,
    firstAppearance,
    traits: c.traits
      .map((t) => t.replace(/\[\[|\]\]/g, '').trim())
      .filter((t) => t && !GAME_TRAIT.test(t)),
  };
}

/** "Affiliation · Origine", without repeating the same value twice. */
export function affiliationLine(c: Character): string {
  const parts = [c.faction, c.origin].map((p) => p.trim()).filter(Boolean);
  if (parts.length === 2 && parts[0].toLowerCase() === parts[1].toLowerCase()) {
    return parts[0];
  }
  return parts.join(' · ');
}
