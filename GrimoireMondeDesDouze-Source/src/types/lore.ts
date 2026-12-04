export type CharacterCategory = 'quete' | 'boss' | 'dofus' | 'pantheon';

export type CharacterStatus =
  | 'vivant'
  | 'disparu'
  | 'decede'
  | 'legendaire'
  | 'incertain';

export type StoryRole =
  | 'Allié'
  | 'Mentor'
  | 'Rival'
  | 'Antagoniste'
  | 'Neutre'
  | 'Légende'
  | 'Boss de Donjon';

export type RelationKind = 'ally' | 'rival' | 'family' | 'enemy' | 'mystery';

export interface StoryEntry {
  id: string;
  chapter: string;
  title: string;
  description: string;
  unlockLevel?: number;
  isSpoiler?: boolean;
}

export interface CharacterRelation {
  targetId: string;
  label: string;
  kind: RelationKind;
}

export interface Character {
  id: string;
  category: CharacterCategory;
  alsoInQuests?: boolean;
  arc?: string;
  levelNumber?: number;
  name: string;
  epithet: string;
  portrait: string;
  fallbackPortrait?: string;
  faction: string;
  /** Sheet id of the faction or god named in `faction`, when one exists. */
  factionId?: string;
  origin: string;
  dungeon?: string;
  dungeonLevel?: string;
  status: CharacterStatus;
  role: StoryRole;
  firstAppearance: string;
  quote: string;
  dialogues?: string[];
  summary: string;
  storyEntries: StoryEntry[];
  relations: CharacterRelation[];
  traits: string[];
  chroniclerNote: string;
}

export interface GrimoireMeta {
  title: string;
  subtitle: string;
  author: string;
  epigraph: string;
}

export interface GrimoireData {
  meta: GrimoireMeta;
  characters: Character[];
}

export const CATEGORY_LABELS: Record<CharacterCategory, string> = {
  quete: 'Quête Principale',
  boss: 'Boss de Donjon',
  dofus: 'Dofus',
  pantheon: 'Panthéon & Factions',
};

export const STATUS_LABELS: Record<CharacterStatus, string> = {
  vivant: 'Vivant',
  disparu: 'Disparu',
  decede: 'Décédé',
  legendaire: 'Légendaire',
  incertain: 'Incertain',
};

export const RELATION_KIND_LABELS: Record<RelationKind, string> = {
  ally: 'Allié',
  rival: 'Rival',
  family: 'Lien du sang',
  enemy: 'Ennemi',
  mystery: 'Lien trouble',
};
