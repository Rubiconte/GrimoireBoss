import React, { useState } from 'react';
import { Clock, Eye, Lock, Sparkles } from 'lucide-react';
import { Character } from '../types/lore';
import { CHRONOLOGY_EVENTS, TimelineEvent } from '../data/chronology';
import { CornerFiligree, InkBrushDivider } from './BookOrnaments';

interface ChronologySpreadProps {
  allCharacters: Character[];
  progressLevel: number;
  onNavigateToCharacter: (targetId: string) => void;
}

export const ChronologySpread: React.FC<ChronologySpreadProps> = ({
  allCharacters,
  progressLevel,
  onNavigateToCharacter,
}) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const charByLowerName = new Map<string, Character>();
  for (const c of allCharacters) {
    charByLowerName.set(c.name.trim().toLowerCase(), c);
  }

  const originEvents = CHRONOLOGY_EVENTS.filter((e) => e.era === 'origins');
  const modernEvents = CHRONOLOGY_EVENTS.filter((e) => e.era === 'modern');

  const renderEvent = (ev: TimelineEvent) => {
    const isHidden =
      Boolean(ev.isSpoiler) && progressLevel < 999 && !revealedIds[ev.id];

    const linkedChars = ev.linkedNames
      .map((name) => charByLowerName.get(name.toLowerCase()))
      .filter(Boolean) as Character[];

    return (
      <article key={ev.id} className="timeline-entry">
        <span className={`timeline-node ${isHidden ? 'spoiler' : ''}`} />
        <div className="timeline-chapter">{ev.date}</div>
        <h3 className="timeline-title">{ev.title}</h3>
        {isHidden ? (
          <button
            type="button"
            className="spoiler-veil"
            onClick={() =>
              setRevealedIds((prev) => ({ ...prev, [ev.id]: true }))
            }
          >
            <span
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Lock size={13} />
              Événement Majeur (Spoiler) · Cliquer pour révéler
            </span>
            <Eye size={14} />
          </button>
        ) : (
          <>
            <p className="timeline-desc">{ev.description}</p>
            {linkedChars.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 5,
                  marginTop: 7,
                }}
              >
                {linkedChars.map((target) => (
                  <button
                    key={target.id}
                    type="button"
                    className="filter-pill"
                    style={{ fontSize: '0.67rem', padding: '2px 8px' }}
                    onClick={() => onNavigateToCharacter(target.id)}
                  >
                    {target.name}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </article>
    );
  };

  return (
    <>
      <section className="book-page page-left">
        <CornerFiligree position="tl" />
        <CornerFiligree position="bl" />
        <div className="page-content">
          <div className="story-scroll">
            <div className="story-kicker">Chronologie Officielle</div>
            <h2 className="story-page-title" style={{ paddingRight: 0 }}>
              Des Origines au Gel de Frigost
            </h2>
            <InkBrushDivider />
            <div className="timeline">{originEvents.map(renderEvent)}</div>
          </div>
        </div>
        <span className="page-number">Chronologie I</span>
      </section>

      <section className="book-page page-right">
        <CornerFiligree position="tr" />
        <CornerFiligree position="br" />
        <div className="page-content">
          <div className="story-scroll">
            <div className="story-kicker">Âge des Dofus &amp; Éliocalypse</div>
            <h2 className="story-page-title" style={{ paddingRight: 0 }}>
              L’Ère Moderne &amp; les Prophéties
            </h2>
            <InkBrushDivider />
            <div className="timeline">{modernEvents.map(renderEvent)}</div>
          </div>
        </div>
        <span className="page-number">Chronologie II</span>
      </section>
    </>
  );
};
