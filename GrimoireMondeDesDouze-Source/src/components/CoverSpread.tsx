import React, { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  Character,
  CharacterCategory,
  GrimoireMeta,
} from '../types/lore';
import {
  CornerFiligree,
  GrimoireCrest,
  InkBrushDivider,
} from './BookOrnaments';
import {
  InkDofusIcon,
  InkHornedSkullIcon,
  InkHourglassIcon,
  InkOpenBookIcon,
  InkPantheonIcon,
  InkQuillIcon,
} from './HandDrawnIcons';
import { handlePortraitError } from '../utils/portraitFallback';
import { affiliationLine, statusLabel } from '../utils/dossier';

interface CoverSpreadProps {
  meta: GrimoireMeta;
  characters: Character[];
  categoryFilter: 'all' | CharacterCategory;
  onCategoryFilterChange: (next: 'all' | CharacterCategory) => void;
  onSelectCharacter: (index: number) => void;
  onOpenChronology: () => void;
  onOpenLibrary: () => void;
}

const CHAPTER_INTROS: Record<CharacterCategory, string> = {
  dofus:
    'Les œufs des Dragons, convoités depuis l’aube du monde. Chaque Dofus porte la mémoire de celui qui l’a pondu, et le sang de ceux qui l’ont porté.',
  quete:
    'Héros, Dragons, tyrans et témoins : les figures dont les choix ont plié le cours des âges, d’Amakna aux confins de l’Éliocalypse.',
  boss:
    'Ceux qui tiennent encore leurs bastions. Pour chacun, ce que les survivants ont bien voulu en raconter.',
  pantheon:
    'Les Douze qui règnent depuis l’Inglorium, les dieux qu’ils n’ont pas invités, et les ordres, cités et conjurations qui se disputent le monde en leur nom — ou contre eux.',
};

const CHAPTER_ICONS: Record<CharacterCategory, React.ReactNode> = {
  dofus: <InkDofusIcon size={34} />,
  quete: <InkQuillIcon size={34} />,
  boss: <InkHornedSkullIcon size={34} />,
  pantheon: <InkPantheonIcon size={34} />,
};

/** Lowercase, accents removed: "Écho" and "echo" match the same sheet. */
function fold(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** 0 = name starts with the query … 3 = only the text mentions it. */
function matchRank(char: Character, q: string): number {
  const name = fold(char.name);
  if (name.startsWith(q)) return 0;
  if (name.includes(q)) return 1;
  const tags = fold([char.epithet, char.faction, char.origin, char.dungeon ?? '', ...char.traits].join(' '));
  if (tags.includes(q)) return 2;
  if (fold(char.summary).includes(q)) return 3;
  return -1;
}

function excerpt(text: string, max = 260): string {
  const first = text.split(/\n\s*\n/)[0]?.trim() ?? '';
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

const BOSS_LEVEL_FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: '1-60', label: 'Niv. 1–60' },
  { id: '61-120', label: 'Niv. 61–120' },
  { id: '121-180', label: 'Niv. 121–180' },
  { id: '190-200', label: 'Niv. 190–200' },
] as const;

const PANTHEON_FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'Les Dieux', label: 'Les Dieux' },
  { id: 'Les Factions', label: 'Les Factions' },
  { id: 'Les Protecteurs', label: 'Les Protecteurs' },
] as const;

const DOFUS_ARC_FILTERS = [
  { id: 'all', label: 'Tous' },
  { id: 'Primordiaux', label: 'Primordiaux' },
  { id: 'Éliocalypse', label: 'Éliocalypse' },
  { id: 'Grands Arcs', label: 'Autres cycles' },
] as const;

export const CoverSpread: React.FC<CoverSpreadProps> = ({
  meta,
  characters,
  categoryFilter,
  onCategoryFilterChange,
  onSelectCharacter,
  onOpenChronology,
  onOpenLibrary,
}) => {
  const [query, setQuery] = useState('');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [previewId, setPreviewId] = useState<string | null>(null);

  React.useEffect(() => {
    setSubFilter('all');
    setQuery('');
    setPreviewId(null);
  }, [categoryFilter]);

  const stats = useMemo(() => {
    const dofus = characters.filter((c) => c.category === 'dofus').length;
    const quetes = characters.filter(
      (c) => c.category === 'quete' || c.alsoInQuests
    ).length;
    const pureNpcs = characters.filter((c) => c.category === 'quete').length;
    const bosses = characters.filter((c) => c.category === 'boss').length;
    const pantheon = characters.filter((c) => c.category === 'pantheon').length;
    return { dofus, quetes, pureNpcs, bosses, pantheon };
  }, [characters]);

  const questArcs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of characters) {
      if (c.category === 'quete' && c.arc) {
        counts.set(c.arc, (counts.get(c.arc) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([arc]) => arc);
  }, [characters]);

  // Home page search: every chapter at once, best matches first.
  const homeResults = useMemo(() => {
    const q = fold(query.trim());
    if (categoryFilter !== 'all' || q.length < 2) return [];
    return characters
      .map((char, originalIndex) => ({ char, originalIndex, rank: matchRank(char, q) }))
      .filter((r) => r.rank >= 0)
      .sort((a, b) => a.rank - b.rank || a.char.name.localeCompare(b.char.name, 'fr'))
      .slice(0, 60);
  }, [characters, query, categoryFilter]);

  const filteredCharacters = useMemo(() => {
    if (categoryFilter === 'all') return [];
    const q = fold(query.trim());
    return characters
      .map((char, idx) => ({ char, originalIndex: idx }))
      .filter(({ char }) => {
        if (categoryFilter === 'dofus') {
          if (char.category !== 'dofus') return false;
        } else if (categoryFilter === 'quete') {
          if (char.category !== 'quete' && !char.alsoInQuests) return false;
        } else if (categoryFilter === 'boss') {
          if (char.category !== 'boss') return false;
        } else if (categoryFilter === 'pantheon') {
          if (char.category !== 'pantheon') return false;
        }
        if (subFilter !== 'all') {
          if (categoryFilter === 'dofus' || categoryFilter === 'pantheon') {
            if (char.arc !== subFilter) return false;
          } else if (categoryFilter === 'boss') {
            const lvl = char.levelNumber ?? 0;
            if (subFilter === '1-60' && lvl > 60) return false;
            if (subFilter === '61-120' && (lvl < 61 || lvl > 120)) return false;
            if (subFilter === '121-180' && (lvl < 121 || lvl > 180)) return false;
            if (subFilter === '190-200' && lvl < 181) return false;
          } else if (categoryFilter === 'quete') {
            if (subFilter === 'npc-only' && char.category !== 'quete') return false;
            else if (
              subFilter === 'boss-quete' &&
              !(char.category === 'boss' && char.alsoInQuests)
            )
              return false;
            else if (
              subFilter !== 'npc-only' &&
              subFilter !== 'boss-quete' &&
              char.arc !== subFilter
            )
              return false;
          }
        }
        if (!q) return true;
        const haystack = fold(
          [
            char.name,
            char.epithet,
            char.faction,
            char.origin,
            char.dungeon ?? '',
            char.dungeonLevel ?? '',
            char.arc ?? '',
            char.summary,
            ...char.traits,
          ].join(' ')
        );
        return haystack.includes(q);
      });
  }, [characters, query, categoryFilter, subFilter]);

  const preview =
    filteredCharacters.find(({ char }) => char.id === previewId) ??
    filteredCharacters[0] ??
    null;

  const sectionHeading =
    categoryFilter === 'dofus'
      ? 'Les Dofus'
      : categoryFilter === 'quete'
      ? 'Figures & Légendes'
      : categoryFilter === 'pantheon'
      ? 'Panthéon & Factions'
      : 'Gardiens des Donjons';

  return (
    <>
      {/* LEFT PAGE : PURE DOFUS TITLE PAGE (NO KPI STATS BOX) */}
      <section className="book-page page-left">
        <CornerFiligree position="tl" />
        <CornerFiligree position="bl" />

        {categoryFilter === 'all' ? (
          <div className="page-content cover-spread-left">
            <div style={{ marginTop: 28 }}>
              <h1 className="cover-title">{meta.title}</h1>
              <p className="cover-subtitle">{meta.subtitle}</p>
              <InkBrushDivider />
            </div>

            <GrimoireCrest />

            <div style={{ marginBottom: 14 }}>
              <p className="cover-epigraph">{meta.epigraph}</p>
              <div className="cover-author">{meta.author}</div>
            </div>

          </div>
        ) : (
          <div className="page-content chapter-preface">
            <div className="chapter-preface-head">
              {CHAPTER_ICONS[categoryFilter]}
              <h1 className="chapter-preface-title">{sectionHeading}</h1>
              <p className="chapter-preface-intro">
                {CHAPTER_INTROS[categoryFilter]}
              </p>
              <InkBrushDivider />
            </div>

            {preview ? (
              <button
                type="button"
                className="chapter-preview"
                onClick={() => onSelectCharacter(preview.originalIndex)}
                title={`Ouvrir la fiche de ${preview.char.name}`}
              >
                <img
                  src={preview.char.portrait}
                  alt=""
                  className="chapter-preview-portrait"
                  onError={(e) =>
                    handlePortraitError(
                      e.currentTarget,
                      preview.char.fallbackPortrait
                    )
                  }
                />
                <span className="chapter-preview-name">{preview.char.name}</span>
                <span className="chapter-preview-epithet">
                  {preview.char.epithet}
                </span>
                <span className="chapter-preview-text">
                  {preview.char.quote || excerpt(preview.char.summary)}
                </span>
                <span className="chapter-preview-open">
                  Ouvrir la fiche · p. {preview.originalIndex * 2 + 2}
                </span>
              </button>
            ) : (
              <div className="toc-empty">Aucune entrée à présenter.</div>
            )}

          </div>
        )}

        <span className="page-number">I</span>
      </section>

      {/* RIGHT PAGE : CLASSIC TABLE DES MATIERES + PREFACE */}
      <section className="book-page page-right">
        <CornerFiligree position="tr" />
        <CornerFiligree position="br" />

        <div className="page-content">
          {categoryFilter === 'all' && (
            <div className="parchment-search home-search">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && homeResults[0]) onSelectCharacter(homeResults[0].originalIndex);
                  if (e.key === 'Escape') setQuery('');
                }}
                placeholder="Rechercher dans tout le grimoire…"
                style={{ paddingLeft: 10 }}
                aria-label="Rechercher dans tout le grimoire"
              />
            </div>
          )}
          {categoryFilter === 'all' && query.trim().length >= 2 ? (
            <>
              <div className="toc-header">
                <h2 className="toc-title">Recherche</h2>
                <span className="toc-count">
                  {homeResults.length >= 60 ? '60+' : homeResults.length} entrées
                </span>
              </div>
              <InkBrushDivider />
              <div className="toc-list" style={{ maxHeight: 'min(520px, calc(100vh - 230px))' }}>
                {homeResults.length === 0 ? (
                  <div className="toc-empty">Aucune page ne mentionne « {query.trim()} ».</div>
                ) : (
                  homeResults.map(({ char, originalIndex }) => (
                    <button
                      key={char.id}
                      type="button"
                      className="toc-item"
                      onClick={() => onSelectCharacter(originalIndex)}
                    >
                      <img
                        src={char.portrait}
                        alt={char.name}
                        className="toc-avatar"
                        loading="lazy"
                        onError={(e) => handlePortraitError(e.currentTarget, char.fallbackPortrait)}
                      />
                      <div className="toc-info">
                        <div className="toc-name">{char.name}</div>
                        <div className="toc-epithet">{char.epithet}</div>
                        <div className="toc-meta-row">
                          <span>{CATEGORY_LABELS[char.category]}</span>
                          <span>·</span>
                          <span>{char.dungeon || affiliationLine(char) || statusLabel(char)}</span>
                        </div>
                      </div>
                      <span className="toc-page-ref">p. {originalIndex * 2 + 2}</span>
                    </button>
                  ))
                )}
              </div>
            </>
          ) : categoryFilter === 'all' ? (
            <div className="story-scroll" style={{ justifyContent: 'space-between' }}>
              <div>
                <h2
                  className="story-page-title"
                  style={{ paddingRight: 0, textAlign: 'center', marginTop: 10 }}
                >
                  Note de l’Auteur
                </h2>
                <InkBrushDivider />

                <p className="char-summary">
                  On dit souvent dans les tavernes d’Amakna qu’un Bwork ne sait
                  pas tenir une plume sans la briser. J’ai pourtant passé des
                  années à recopier ce que les érudits de Bonta, les miliciens de
                  Brâkmar et les vieux sages de Pandala préfèrent garder pour
                  eux.
                </p>

                <p
                  className="timeline-desc"
                  style={{ marginTop: 10 }}
                >
                  Ce recueil rassemble l’histoire des Dofus, des Dragons qui les
                  ont pondus, des grandes figures qui traversent nos époques et
                  des gardiens qui tiennent encore leurs bastions. Les chapitres
                  les plus sensibles restent fermés tant que vous ne choisissez
                  pas de les lire. Merci aux scribes qui ont tenu les archives
                  avant moi, sans qui ce grimoire n’existerait pas.
                </p>
              </div>

              <div style={{ marginTop: 6, marginBottom: 22 }}>
                <div
                  className="section-heading"
                  style={{ justifyContent: 'center', marginBottom: 6 }}
                >
                  Table des Matières
                </div>

                <div className="book-toc-lines book-toc-compact">
                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={() => onCategoryFilterChange('dofus')}
                  >
                    <InkDofusIcon size={26} />
                    <span className="book-toc-label">Les Dofus</span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">{stats.dofus} entrées</span>
                  </button>

                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={() => onCategoryFilterChange('quete')}
                  >
                    <InkQuillIcon size={26} />
                    <span className="book-toc-label">
                      Figures, Dragons &amp; Récits
                    </span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">
                      {stats.pureNpcs} entrées
                    </span>
                  </button>

                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={() => onCategoryFilterChange('boss')}
                  >
                    <InkHornedSkullIcon size={26} />
                    <span className="book-toc-label">Gardiens des Donjons</span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">{stats.bosses} entrées</span>
                  </button>

                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={() => onCategoryFilterChange('pantheon')}
                  >
                    <InkPantheonIcon size={26} />
                    <span className="book-toc-label">Panthéon &amp; Factions</span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">{stats.pantheon} entrées</span>
                  </button>

                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={onOpenChronology}
                  >
                    <InkHourglassIcon size={26} />
                    <span className="book-toc-label">
                      Chronologie du Monde des Douze
                    </span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">An 0 à 789</span>
                  </button>

                  <button
                    type="button"
                    className="book-toc-line"
                    style={{ alignItems: 'center' }}
                    onClick={onOpenLibrary}
                  >
                    <InkOpenBookIcon size={26} />
                    <span className="book-toc-label">
                      Bibliothèque d’Amakna
                    </span>
                    <span className="book-toc-dots" />
                    <span className="book-toc-count">42 manuscrits</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="toc-header">
                <h2 className="toc-title">{sectionHeading}</h2>
                <span className="toc-count">
                  {filteredCharacters.length} entrées
                </span>
              </div>
              <InkBrushDivider />

              {categoryFilter === 'dofus' && (
                <div className="filter-pills">
                  {DOFUS_ARC_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`filter-pill ${
                        subFilter === f.id ? 'active' : ''
                      }`}
                      onClick={() => setSubFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {categoryFilter === 'pantheon' && (
                <div className="filter-pills">
                  {PANTHEON_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`filter-pill ${
                        subFilter === f.id ? 'active' : ''
                      }`}
                      onClick={() => setSubFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {categoryFilter === 'boss' && (
                <div className="filter-pills">
                  {BOSS_LEVEL_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`filter-pill ${
                        subFilter === f.id ? 'active' : ''
                      }`}
                      onClick={() => setSubFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {categoryFilter === 'quete' && (
                <div className="filter-pills">
                  <button
                    type="button"
                    className={`filter-pill ${
                      subFilter === 'all' ? 'active' : ''
                    }`}
                    onClick={() => setSubFilter('all')}
                  >
                    Tous
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${
                      subFilter === 'npc-only' ? 'active' : ''
                    }`}
                    onClick={() => setSubFilter('npc-only')}
                  >
                    Héros &amp; Dragons
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${
                      subFilter === 'boss-quete' ? 'active' : ''
                    }`}
                    onClick={() => setSubFilter('boss-quete')}
                  >
                    Gardiens liés
                  </button>
                  {questArcs.slice(0, 2).map((arc) => (
                    <button
                      key={arc}
                      type="button"
                      className={`filter-pill ${
                        subFilter === arc ? 'active' : ''
                      }`}
                      onClick={() => setSubFilter(arc)}
                    >
                      {arc}
                    </button>
                  ))}
                </div>
              )}

              <div className="parchment-search">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un nom..."
                  style={{ paddingLeft: 10 }}
                  aria-label="Rechercher dans ce chapitre"
                />
              </div>

              <div
                className="toc-list"
                style={{ maxHeight: 'min(420px, calc(100vh - 295px))' }}
              >
                {filteredCharacters.length === 0 ? (
                  <div className="toc-empty">
                    Aucune entrée ne correspond à cette recherche.
                  </div>
                ) : (
                  filteredCharacters.map(({ char, originalIndex }) => (
                    <button
                      key={char.id}
                      type="button"
                      className={`toc-item ${
                        preview?.char.id === char.id ? 'previewed' : ''
                      }`}
                      onClick={() => onSelectCharacter(originalIndex)}
                      onMouseEnter={() => setPreviewId(char.id)}
                      onFocus={() => setPreviewId(char.id)}
                    >
                      <img
                        src={char.portrait}
                        alt={char.name}
                        className="toc-avatar"
                        loading="lazy"
                        onError={(e) =>
                          handlePortraitError(
                            e.currentTarget,
                            char.fallbackPortrait
                          )
                        }
                      />
                      <div className="toc-info">
                        <div className="toc-name">{char.name}</div>
                        <div className="toc-epithet">{char.epithet}</div>
                        <div className="toc-meta-row">
                          <span>{char.dungeon || affiliationLine(char) || CATEGORY_LABELS[char.category]}</span>
                          <span>·</span>
                          <span>{statusLabel(char)}</span>
                        </div>
                      </div>
                      <span className="toc-page-ref">
                        p. {originalIndex * 2 + 2}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        <span className="page-number">II</span>
      </section>
    </>
  );
};
