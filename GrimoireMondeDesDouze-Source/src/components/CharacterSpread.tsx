import React from 'react';
import { Bookmark } from 'lucide-react';
import { Character } from '../types/lore';
import { CornerFiligree, InkBrushDivider } from './BookOrnaments';
import { InkWaxSealIcon } from './HandDrawnIcons';
import { handlePortraitError } from '../utils/portraitFallback';
import { affiliationLine, statusLabel } from '../utils/dossier';

interface CharacterSpreadProps {
  character: Character;
  characterIndex: number;
  allCharacters: Character[];
  progressLevel: number;
  unlockedEntryIds: Set<string>;
  isPinned: boolean;
  onTogglePin: (characterId: string) => void;
  onToggleUnlockEntry: (entryId: string) => void;
  onUnlockAllForCharacter: (entryIds: string[]) => void;
  onNavigateToCharacter: (targetId: string) => void;
  onZoomPortrait: (character: Character) => void;
}

export const CharacterSpread: React.FC<CharacterSpreadProps> = ({
  character,
  characterIndex,
  allCharacters,
  progressLevel,
  unlockedEntryIds,
  isPinned,
  onTogglePin,
  onToggleUnlockEntry,
  onUnlockAllForCharacter,
  onNavigateToCharacter,
  onZoomPortrait,
}) => {
  const leftPageNum = characterIndex * 2 + 2;
  const rightPageNum = leftPageNum + 1;

  const resolvedRelations = character.relations
    .map((rel) => {
      const target = allCharacters.find((c) => c.id === rel.targetId);
      if (!target) return null;
      return { rel, target };
    })
    .filter(Boolean) as Array<{
    rel: Character['relations'][number];
    target: Character;
  }>;

  const questEntries = character.storyEntries.filter(
    (e) => !e.id.startsWith('bd-')
  );

  const factionTarget = character.factionId
    ? allCharacters.find((c) => c.id === character.factionId)
    : undefined;

  const isEntryUnlocked = (entryId: string, unlockLevel?: number) => {
    if (progressLevel >= 999) return true;
    if (unlockedEntryIds.has(entryId)) return true;
    if (progressLevel <= 0) return false;
    const reqLevel = unlockLevel ?? character.levelNumber ?? 1;
    return reqLevel <= progressLevel;
  };

  const lockedEntryIds = questEntries
    .filter((entry) => !isEntryUnlocked(entry.id, entry.unlockLevel))
    .map((e) => e.id);

  const bioParagraphs = character.summary
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      {/* LEFT PAGE : ENGRAVED PLATE, IDENTITY & RELATIONS */}
      <section className="book-page page-left">
        <CornerFiligree position="tl" />
        <CornerFiligree position="bl" />

        <div className="page-content">
          <div className="char-hero-row" style={{ marginTop: 4 }}>
            <div
              className="portrait-frame"
              onClick={() => onZoomPortrait(character)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onZoomPortrait(character);
                }
              }}
              title="Agrandir la planche"
            >
              <img
                src={character.portrait}
                alt={character.name}
                onError={(e) =>
                  handlePortraitError(
                    e.currentTarget,
                    character.fallbackPortrait
                  )
                }
              />
            </div>

            <div className="char-identity">
              <h1 className="char-name">{character.name}</h1>
              <p className="char-epithet">{character.epithet}</p>

              <div className="dossier-meta-list">
                {affiliationLine(character) && (
                  <div className="dossier-meta-item">
                    <span className="dossier-meta-value">
                      {factionTarget ? (
                        <>
                          <button
                            type="button"
                            className="dossier-faction-link"
                            onClick={() => onNavigateToCharacter(factionTarget.id)}
                            title={`Ouvrir la fiche : ${factionTarget.name}`}
                          >
                            {character.faction}
                          </button>
                          {character.origin &&
                          character.origin.toLowerCase() !== character.faction.toLowerCase()
                            ? ` · ${character.origin}`
                            : ''}
                        </>
                      ) : (
                        affiliationLine(character)
                      )}
                    </span>
                  </div>
                )}
                {character.dungeon && (
                  <div className="dossier-meta-item">
                    <span
                      className="dossier-meta-value"
                      style={{ color: '#7c1f1a' }}
                    >
                      {character.dungeon}
                    </span>
                  </div>
                )}
                <div className="dossier-meta-item">
                  <span
                    className="dossier-meta-value"
                    style={{
                      fontStyle: 'italic',
                      fontWeight: 400,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {[character.firstAppearance, statusLabel(character)]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </div>
              </div>

              {character.traits.length > 0 && (
                <div className="traits-row">
                  {character.traits.map((trait) => (
                    <span key={trait} className="trait-chip">
                      {trait}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {character.quote && (
            <blockquote className="char-quote">{character.quote}</blockquote>
          )}

          {resolvedRelations.length > 0 && (
            <>
              <div className="section-heading" style={{ marginTop: 18 }}>
                Liens &amp; Allégeances
              </div>
              <div className="relations-grid">
                {resolvedRelations.map(({ rel, target }) => (
                  <button
                    key={`${rel.targetId}-${rel.label}`}
                    type="button"
                    className="relation-card"
                    onClick={() => onNavigateToCharacter(target.id)}
                    title={`Ouvrir la page de ${target.name}`}
                  >
                    <img
                      src={target.portrait}
                      alt={target.name}
                      className="relation-avatar"
                      loading="lazy"
                      onError={(e) =>
                        handlePortraitError(
                          e.currentTarget,
                          target.fallbackPortrait
                        )
                      }
                    />
                    <div className="relation-text">
                      <div className="relation-name">{target.name}</div>
                      <div className="relation-label">{rel.label}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {character.chroniclerNote && (
            <div className="margin-note">
              <div className="margin-note-label">
                {character.category === 'dofus'
                  ? 'Inscription des Archives'
                  : 'Note en marge de Rubicon'}
              </div>
              <p className="margin-note-text">{character.chroniclerNote}</p>
            </div>
          )}
        </div>

        <span className="page-number">{leftPageNum}</span>
      </section>

      {/* RIGHT PAGE : PRINTED ENCYCLOPEDIA PROSE */}
      <section className="book-page page-right">
        <CornerFiligree position="tr" />
        <CornerFiligree position="br" />

        <button
          type="button"
          className={`page-bookmark-ribbon ${isPinned ? 'pinned' : ''}`}
          onClick={() => onTogglePin(character.id)}
          title={isPinned ? 'Retirer le marque-page' : 'Marquer cette page'}
          aria-label={
            isPinned ? 'Retirer le marque-page' : 'Marquer cette page'
          }
        >
          <Bookmark size={14} fill={isPinned ? 'currentColor' : 'none'} />
        </button>

        <div className="page-content">
          <div className="story-scroll">
            <h2 className="story-page-title" style={{ paddingRight: 44 }}>
              {character.category === 'dofus'
                ? 'Histoire & Légende'
                : character.category === 'pantheon'
                ? 'Mythes & Annales'
                : 'Notice Biographique'}
            </h2>
            <InkBrushDivider />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {bioParagraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={pIdx === 0 ? 'char-summary' : 'timeline-desc'}
                >
                  {para}
                </p>
              ))}
            </div>

            {questEntries.length > 0 && (
              <>
                <div
                  className="section-heading"
                  style={{ justifyContent: 'space-between', marginTop: 20 }}
                >
                  <span>
                    {character.category === 'dofus'
                      ? 'Chroniques'
                      : 'Récits & Secrets'}
                  </span>
                  {lockedEntryIds.length > 0 && (
                    <button
                      type="button"
                      className="ink-text-link"
                      onClick={() => onUnlockAllForCharacter(lockedEntryIds)}
                    >
                      Tout lire
                    </button>
                  )}
                </div>

                <div className="timeline">
                  {questEntries.map((entry, idx) => {
                    const unlocked = isEntryUnlocked(
                      entry.id,
                      entry.unlockLevel
                    );
                    const roman =
                      ['I', 'II', 'III', 'IV', 'V', 'VI'][idx] || `${idx + 1}`;

                    return (
                      <article key={entry.id} className="timeline-entry">
                        <h3 className="timeline-title">
                          {roman}. {entry.title}
                        </h3>
                        {!unlocked ? (
                          <button
                            type="button"
                            className="spoiler-veil"
                            onClick={() => onToggleUnlockEntry(entry.id)}
                          >
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 7,
                              }}
                            >
                              <InkWaxSealIcon size={24} />
                              Chapitre masqué (cliquer pour lire)
                            </span>
                          </button>
                        ) : (
                          <p className="timeline-desc">{entry.description}</p>
                        )}
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        <span className="page-number">{rightPageNum}</span>
      </section>
    </>
  );
};
