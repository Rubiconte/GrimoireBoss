import React, { useEffect, useMemo, useState } from 'react';
import {
  InkCompassIcon,
  InkDofusIcon,
  InkHornedSkullIcon,
  InkPantheonIcon,
  InkHourglassIcon,
  InkOpenBookIcon,
  InkQuillIcon,
} from './components/HandDrawnIcons';
import { INITIAL_GRIMOIRE } from './data/initialLore';
import { Character, CharacterCategory } from './types/lore';
import { loadProgress, ReaderProgress, saveProgress, ViewMode } from './utils/storage';
import { handlePortraitError } from './utils/portraitFallback';
import { playPageTurnSound } from './utils/pageSound';
import { CoverSpread } from './components/CoverSpread';
import { CharacterSpread } from './components/CharacterSpread';
import { ChronologySpread } from './components/ChronologySpread';
import { LibrarySpread } from './components/LibrarySpread';

const grimoire = INITIAL_GRIMOIRE;

export const App: React.FC = () => {
  const [progress, setProgress] = useState<ReaderProgress>(() => loadProgress());

  // Reopen on the page the reader left (resolved once, at start-up).
  const [initialView] = useState(() => {
    const last = progress.lastView;
    const idx = last?.characterId
      ? grimoire.characters.findIndex((c) => c.id === last.characterId)
      : -1;
    if (!last || (last.mode === 'character' && idx === -1)) {
      return { mode: 'cover' as ViewMode, category: 'all' as const, idx: 0, bookId: null };
    }
    return { mode: last.mode, category: last.category, idx: Math.max(0, idx), bookId: last.bookId };
  });

  const [viewMode, setViewMode] = useState<ViewMode>(initialView.mode);
  const [coverCategory, setCoverCategory] = useState<'all' | CharacterCategory>(
    initialView.category
  );
  const [characterIndex, setCharacterIndex] = useState<number>(initialView.idx);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(
    initialView.bookId
  );
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | null>(null);
  const [turnKey, setTurnKey] = useState<number>(0);

  const [zoomedCharacter, setZoomedCharacter] = useState<Character | null>(
    null
  );
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeCharacterId = grimoire.characters[characterIndex]?.id ?? null;
  useEffect(() => {
    setProgress((prev) => ({
      ...prev,
      lastView: {
        mode: viewMode,
        category: coverCategory,
        characterId: activeCharacterId,
        bookId: selectedBookId,
      },
    }));
  }, [viewMode, coverCategory, activeCharacterId, selectedBookId]);

  const unlockedSet = useMemo(
    () => new Set(progress.unlockedEntryIds),
    [progress.unlockedEntryIds]
  );

  const pinnedSet = useMemo(
    () => new Set(progress.pinnedIds),
    [progress.pinnedIds]
  );

  const pinnedCharacters = useMemo(() => {
    const map = new Map(
      grimoire.characters.map((c, idx) => [c.id, { char: c, idx }])
    );
    const list: Array<{ char: Character; idx: number }> = [];
    for (const id of progress.pinnedIds) {
      const hit = map.get(id);
      if (hit) list.push(hit);
    }
    return list.slice(0, 9);
  }, [grimoire.characters, progress.pinnedIds]);

  const triggerTurn = (dir: 'next' | 'prev') => {
    setTurnDir(dir);
    setTurnKey((k) => k + 1);
    playPageTurnSound();
  };

  const openCover = (category?: 'all' | CharacterCategory) => {
    if (category) setCoverCategory(category);
    if (viewMode === 'cover') return;
    triggerTurn('prev');
    setViewMode('cover');
  };

  const openChronology = () => {
    if (viewMode === 'chronology') return;
    triggerTurn('next');
    setViewMode('chronology');
  };

  const openLibrary = (bookId?: string) => {
    if (bookId) setSelectedBookId(bookId);
    if (viewMode !== 'library') {
      triggerTurn('next');
      setViewMode('library');
    }
  };

  const openCharacterIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(grimoire.characters.length - 1, idx));
    const dir =
      viewMode === 'character' && clamped < characterIndex ? 'prev' : 'next';
    triggerTurn(dir);
    setCharacterIndex(clamped);
    setViewMode('character');
  };

  const handleNavigateToCharacterId = (targetId: string) => {
    const idx = grimoire.characters.findIndex((c) => c.id === targetId);
    if (idx !== -1) openCharacterIndex(idx);
  };

  const handlePrevPage = () => {
    if (viewMode === 'character') {
      if (characterIndex === 0) openCover();
      else openCharacterIndex(characterIndex - 1);
    } else if (viewMode === 'chronology' || viewMode === 'library') {
      openCover();
    }
  };

  const handleNextPage = () => {
    if (viewMode === 'cover') {
      openCharacterIndex(0);
    } else if (viewMode === 'character') {
      if (characterIndex < grimoire.characters.length - 1) {
        openCharacterIndex(characterIndex + 1);
      }
    } else if (viewMode === 'chronology') {
      openLibrary();
    }
  };

  // Left/Right arrows turn the pages; Escape closes the portrait.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomedCharacter) {
        if (e.key === 'Escape') setZoomedCharacter(null);
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') handleNextPage();
      else if (e.key === 'ArrowLeft') handlePrevPage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    viewMode,
    characterIndex,
    zoomedCharacter,
  ]);

  const handleToggleUnlockEntry = (entryId: string) => {
    setProgress((prev) => {
      if (prev.unlockedEntryIds.includes(entryId)) return prev;
      return {
        ...prev,
        unlockedEntryIds: [...prev.unlockedEntryIds, entryId],
      };
    });
  };

  const handleUnlockAllForCharacter = (entryIds: string[]) => {
    setProgress((prev) => {
      const merged = new Set([...prev.unlockedEntryIds, ...entryIds]);
      return { ...prev, unlockedEntryIds: [...merged] };
    });
  };

  const handleTogglePin = (charId: string) => {
    setProgress((prev) => {
      const exists = prev.pinnedIds.includes(charId);
      const next = exists
        ? prev.pinnedIds.filter((id) => id !== charId)
        : [charId, ...prev.pinnedIds].slice(0, 9);
      return { ...prev, pinnedIds: next };
    });
  };

  const activeCharacter = grimoire.characters[characterIndex] ?? null;

  // The wax seal closes the book: the cover folds shut, then the window goes.
  const handleCloseBook = () => {
    if (closing) return;
    setClosing(true);
    playPageTurnSound();
    window.setTimeout(() => window.grimoireWindow?.close(), 520);
  };

  const [ribbonLabel, setRibbonLabel] = useState<{ text: string; top: number } | null>(
    null
  );
  const handleRibbonHover = (e: React.MouseEvent<HTMLElement>) => {
    const tab = (e.target as HTMLElement).closest<HTMLElement>('[data-label]');
    if (!tab) return setRibbonLabel(null);
    setRibbonLabel({
      text: tab.dataset.label ?? '',
      top: tab.offsetTop + tab.offsetHeight / 2,
    });
  };

  return (
    <div className={`app-stage ${closing ? 'is-closing' : ''}`}>
      {/* OPEN GRIMOIRE */}
      <main className="grimoire-wrapper">
        {/* RIGHT BOOKMARK RIBBONS (OFFICIAL ANKAMA HAND-DRAWN ICONS + PINNED) */}
        <nav
          className="ribbon-tabs"
          aria-label="Marque-pages du grimoire"
          onMouseOver={handleRibbonHover}
          onMouseLeave={() => setRibbonLabel(null)}
        >
          {ribbonLabel && (
            <span className="ribbon-label" style={{ top: ribbonLabel.top }}>
              {ribbonLabel.text}
            </span>
          )}
          <button
            type="button"
            className={`ribbon-tab tab-index ${
              viewMode === 'cover' && coverCategory === 'all' ? 'active' : ''
            }`}
            onClick={() => openCover('all')}
            aria-label="Table des Matières"
            data-label="Table des Matières"
          >
            <InkCompassIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-dofus ${
              viewMode === 'cover' && coverCategory === 'dofus' ? 'active' : ''
            }`}
            onClick={() => openCover('dofus')}
            aria-label="Les Dofus"
            data-label="Les Dofus"
          >
            <InkDofusIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-char ${
              viewMode === 'cover' && coverCategory === 'quete' ? 'active' : ''
            }`}
            onClick={() => openCover('quete')}
            aria-label="Figures & Légendes"
            data-label="Figures & Légendes"
          >
            <InkQuillIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-boss ${
              viewMode === 'cover' && coverCategory === 'boss' ? 'active' : ''
            }`}
            onClick={() => openCover('boss')}
            aria-label="Gardiens des Donjons"
            data-label="Gardiens des Donjons"
          >
            <InkHornedSkullIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-pantheon ${
              viewMode === 'cover' && coverCategory === 'pantheon' ? 'active' : ''
            }`}
            onClick={() => openCover('pantheon')}
            aria-label="Panthéon & Factions"
            data-label="Panthéon & Factions"
          >
            <InkPantheonIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-index ${
              viewMode === 'chronology' ? 'active' : ''
            }`}
            onClick={openChronology}
            aria-label="Chronologie"
            data-label="Chronologie"
          >
            <InkHourglassIcon size={28} />
          </button>

          <button
            type="button"
            className={`ribbon-tab tab-library ${
              viewMode === 'library' ? 'active' : ''
            }`}
            onClick={() => openLibrary()}
            aria-label="Bibliothèque d’Amakna"
            data-label="Bibliothèque d’Amakna"
          >
            <InkOpenBookIcon size={30} />
          </button>

          {pinnedCharacters.length > 0 && (
            <div className="ribbon-sep" aria-hidden="true" />
          )}

          {pinnedCharacters.slice(0, 6).map(({ char, idx }) => (
            <button
              key={char.id}
              type="button"
              className={`ribbon-tab ribbon-pin ${
                char.category === 'dofus'
                  ? 'tab-dofus'
                  : char.category === 'boss'
                  ? 'tab-boss'
                  : char.category === 'pantheon'
                  ? 'tab-pantheon'
                  : 'tab-char'
              } ${
                viewMode === 'character' && characterIndex === idx
                  ? 'active'
                  : ''
              }`}
              onClick={() => openCharacterIndex(idx)}
              aria-label={`Épinglé : ${char.name}`}
              data-label={char.name}
            >
              <img
                src={char.portrait}
                alt={char.name}
                className="ribbon-tab-avatar"
                loading="lazy"
                onError={(e) =>
                  handlePortraitError(e.currentTarget, char.fallbackPortrait)
                }
              />
            </button>
          ))}
        </nav>

        {window.grimoireWindow && (
          <button
            type="button"
            className="closing-seal"
            onClick={handleCloseBook}
            title="Refermer le grimoire"
            aria-label="Refermer le grimoire"
          >
            <span className="closing-seal-wax">R</span>
          </button>
        )}

        <div className="grimoire-cover">
          <span className="cover-corner tl" />
          <span className="cover-corner tr" />
          <span className="cover-corner bl" />
          <span className="cover-corner br" />

          <div className="paper-block">
            <div
              key={`${turnKey}-${turnDir ?? 'idle'}`}
              className={`book-spread ${
                turnDir === 'next'
                  ? 'turning-next'
                  : turnDir === 'prev'
                  ? 'turning-prev'
                  : ''
              }`}
            >
              {viewMode === 'cover' ? (
                <CoverSpread
                  meta={grimoire.meta}
                  characters={grimoire.characters}
                  categoryFilter={coverCategory}
                  onCategoryFilterChange={setCoverCategory}
                  onSelectCharacter={openCharacterIndex}
                  onOpenChronology={openChronology}
                  onOpenLibrary={() => openLibrary()}
                />
              ) : viewMode === 'chronology' ? (
                <ChronologySpread
                  allCharacters={grimoire.characters}
                  progressLevel={progress.maxLevel}
                  onNavigateToCharacter={handleNavigateToCharacterId}
                />
              ) : viewMode === 'library' ? (
                <LibrarySpread initialBookId={selectedBookId} />
              ) : activeCharacter ? (
                <CharacterSpread
                  character={activeCharacter}
                  characterIndex={characterIndex}
                  allCharacters={grimoire.characters}
                  progressLevel={progress.maxLevel}
                  unlockedEntryIds={unlockedSet}
                  isPinned={pinnedSet.has(activeCharacter.id)}
                  onTogglePin={handleTogglePin}
                  onToggleUnlockEntry={handleToggleUnlockEntry}
                  onUnlockAllForCharacter={handleUnlockAllForCharacter}
                  onNavigateToCharacter={handleNavigateToCharacterId}
                  onZoomPortrait={(char) => setZoomedCharacter(char)}
                />
              ) : null}

              {/* DOG-EARED CURLED PARCHMENT CORNERS TO TURN PAGES */}
              <button
                type="button"
                className="dofus-nav-btn dofus-nav-prev"
                disabled={viewMode === 'cover'}
                onClick={handlePrevPage}
                title="Page précédente"
                aria-label="Page précédente"
              />

              <button
                type="button"
                className="dofus-nav-btn dofus-nav-next"
                disabled={
                  viewMode === 'library' ||
                  (viewMode === 'character' &&
                    characterIndex >= grimoire.characters.length - 1)
                }
                onClick={handleNextPage}
                title="Page suivante"
                aria-label="Page suivante"
              />
            </div>
          </div>

          <div className="spine-arch" aria-hidden="true" />
        </div>
      </main>

      {/* PORTRAIT LIGHTBOX */}
      {zoomedCharacter && (
        <div
          className="modal-backdrop"
          onClick={() => setZoomedCharacter(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img
              src={zoomedCharacter.portrait}
              alt={zoomedCharacter.name}
              onError={(e) =>
                handlePortraitError(
                  e.currentTarget,
                  zoomedCharacter.fallbackPortrait
                )
              }
            />
            <div className="lightbox-caption">
              {zoomedCharacter.name} · {zoomedCharacter.epithet}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
