import { CharacterCategory } from '../types/lore';

const PROGRESS_KEY = 'grimoire-lore-progress-v3';

export type ViewMode = 'cover' | 'chronology' | 'library' | 'character';

/** Where the reader was, so the grimoire reopens on the same page. */
export interface LastView {
  mode: ViewMode;
  category: 'all' | CharacterCategory;
  characterId: string | null;
  bookId: string | null;
}

export interface ReaderProgress {
  maxLevel: number; // 0 (all spoilers hidden), 60, 140, or 999 (all unlocked)
  unlockedEntryIds: string[];
  pinnedIds: string[];
  soundEnabled: boolean;
  lastView?: LastView;
}

const DEFAULT_PINNED_IDS = [
  'dofus-emeraude',
  'dofus-cauchemar',
  'dofus-glaces',
  'myth-bolgrot',
  'myth-aguabrial',
];

export function loadProgress(): ReaderProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      return {
        maxLevel: 0,
        unlockedEntryIds: [],
        pinnedIds: DEFAULT_PINNED_IDS,
        soundEnabled: true,
      };
    }
    const parsed = JSON.parse(raw) as Partial<ReaderProgress>;
    return {
      maxLevel: typeof parsed.maxLevel === 'number' ? parsed.maxLevel : 0,
      unlockedEntryIds: Array.isArray(parsed.unlockedEntryIds)
        ? parsed.unlockedEntryIds
        : [],
      pinnedIds: Array.isArray(parsed.pinnedIds)
        ? parsed.pinnedIds
        : DEFAULT_PINNED_IDS,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      lastView:
        parsed.lastView && typeof parsed.lastView.mode === 'string'
          ? parsed.lastView
          : undefined,
    };
  } catch {
    return {
      maxLevel: 0,
      unlockedEntryIds: [],
      pinnedIds: DEFAULT_PINNED_IDS,
      soundEnabled: true,
    };
  }
}

export function saveProgress(progress: ReaderProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {}
}
