import React, { useMemo, useState } from 'react';
import { BookOpen, Feather, Search } from 'lucide-react';
import dofusBooksRaw from '../data/dofusBooks.json';
import { CornerFiligree, InkBrushDivider } from './BookOrnaments';

export interface DofusBook {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  content: string;
}

export const DOFUS_BOOKS: DofusBook[] = dofusBooksRaw as DofusBook[];

interface LibrarySpreadProps {
  initialBookId?: string | null;
}

export const LibrarySpread: React.FC<LibrarySpreadProps> = ({
  initialBookId,
}) => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialBookId || DOFUS_BOOKS[0]?.id || ''
  );

  React.useEffect(() => {
    if (initialBookId) setSelectedId(initialBookId);
  }, [initialBookId]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOFUS_BOOKS;
    return DOFUS_BOOKS.filter((b) =>
      `${b.title} ${b.subtitle} ${b.author} ${b.content.slice(0, 300)}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const activeBook =
    DOFUS_BOOKS.find((b) => b.id === selectedId) || DOFUS_BOOKS[0];

  const paragraphs = useMemo(() => {
    if (!activeBook) return [];
    return activeBook.content
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [activeBook]);

  return (
    <>
      {/* LEFT PAGE : CATALOGUE DES LIVRES OFFICIELS DU JEU */}
      <section className="book-page page-left">
        <CornerFiligree position="tl" />
        <CornerFiligree position="bl" />

        <div className="page-content">
          <div className="toc-header">
            <h2
              className="toc-title"
              style={{ display: 'flex', alignItems: 'center', gap: 7 }}
            >
              <BookOpen size={18} />
              Bibliothèque d’Amakna
            </h2>
            <span className="toc-count">
              {filteredBooks.length} livres du jeu
            </span>
          </div>
          <InkBrushDivider />

          <div className="parchment-search">
            <Search size={15} className="parchment-search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un livre (Rykke Errel, Bolgrot, Hyrkul...)"
              aria-label="Rechercher un livre du jeu"
            />
          </div>

          <div
            className="toc-list"
            style={{ maxHeight: 'min(440px, calc(100vh - 285px))' }}
          >
            {filteredBooks.map((book) => {
              const isSelected = book.id === activeBook?.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  className="toc-item"
                  style={
                    isSelected
                      ? {
                          background: 'rgba(168, 114, 52, 0.22)',
                          borderColor: '#7c4c1e',
                        }
                      : undefined
                  }
                  onClick={() => setSelectedId(book.id)}
                >
                  <div className="toc-info">
                    <div className="toc-name">{book.title}</div>
                    {book.subtitle && (
                      <div className="toc-epithet">{book.subtitle}</div>
                    )}
                    <div className="toc-meta-row">
                      <span>par {book.author}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <span className="page-number">Bibliothèque</span>
      </section>

      {/* RIGHT PAGE : LECTEUR INTEGRAL DU LIVRE DOFUS */}
      <section className="book-page page-right">
        <CornerFiligree position="tr" />
        <CornerFiligree position="br" />

        <div className="page-content">
          {activeBook && (
            <div className="story-scroll">
              <div className="story-kicker">Manuscrit Officiel en Jeu</div>
              <h2 className="story-page-title" style={{ paddingRight: 0 }}>
                {activeBook.title}
              </h2>
              {activeBook.subtitle && (
                <p
                  className="char-epithet"
                  style={{ marginTop: 3, marginBottom: 4 }}
                >
                  {activeBook.subtitle}
                </p>
              )}
              <InkBrushDivider />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'char-summary' : 'timeline-desc'}
                    style={
                      idx > 0
                        ? { fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }
                        : undefined
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div
                className="chronicler-note"
                style={{
                  marginTop: 18,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Feather size={13} />
                <span>Signé : {activeBook.author}</span>
              </div>
            </div>
          )}
        </div>

        <span className="page-number">Manuscrit</span>
      </section>
    </>
  );
};
