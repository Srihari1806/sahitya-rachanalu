import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';
import { shelves as defaultShelves } from '../data/content.js';

export default function LibraryOfSouls() {
  const { state, update, go } = useHouse();
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'memory' | 'journal' | 'cinema' | 'essay'
  const [searchQuery, setSearchQuery] = useState('');
  const [publicCreations, setPublicCreations] = useState([]);
  const [openBook, setOpenBook] = useState(null);

  useEffect(() => {
    async function loadPublic() {
      const items = await dataService.getPublicCreations();
      setPublicCreations(items);
    }
    loadPublic();
  }, []);

  // Filter items
  const filteredCreations = publicCreations.filter((item) => {
    if (activeFilter !== 'all' && item.type !== activeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchExcerpt = item.excerpt?.toLowerCase().includes(q);
      const matchAuthor = item.author?.toLowerCase().includes(q);
      const matchLoc = item.location?.toLowerCase().includes(q);
      return matchTitle || matchExcerpt || matchAuthor || matchLoc;
    }
    return true;
  });

  return (
    <div className="room-page library-page" data-screen-label="The Library">
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>

        {/* Library Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="room-eyebrow">ROOM 15 · THE LIBRARY</div>
            <h2 className="room-title">The Library of Souls</h2>
            <div className="room-telugu">ఆత్మల గ్రంథాలయం</div>
            <p className="room-desc">
              The democratic collective archive. Every memory, poem, and journal published by the community rests here as a volume on the shelf.
            </p>
          </div>
          <button
            className="btn-outline"
            onClick={() => go('atlas')}
            style={{ fontSize: '12px', padding: '8px 16px' }}
          >
            🗺️ VIEW STORY ATLAS →
          </button>
        </div>

        {/* Discovery & Search Filters */}
        <div style={{
          marginTop: '28px', padding: '18px 24px',
          background: 'var(--paper-cream)', border: '1px solid var(--border-2)',
          borderRadius: '4px', display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['all', 'memory', 'journal', 'cinema', 'essay'].map((f) => (
              <button
                key={f}
                className={`chip ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
                style={{ fontSize: '11px', textTransform: 'uppercase' }}
              >
                {f === 'all' ? 'All Works' : f}
              </button>
            ))}
          </div>

          <input
            style={{
              padding: '6px 14px', borderRadius: '3px',
              border: '1px solid var(--border)', background: '#fff',
              fontSize: '13px', width: '240px'
            }}
            placeholder="Search by topic, place or creator…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Classic Shelves View */}
        <div className="library-shelves" style={{ marginTop: '36px' }}>
          <div>
            <div className="library-shelf-name">COMMUNITY VOLUMES ({filteredCreations.length})</div>
            <div className="library-books-row" style={{ flexWrap: 'wrap', gap: '12px', minHeight: '160px' }}>
              {filteredCreations.map((item, i) => {
                const bookColors = ['#9c3d2e', '#3f6b52', '#7d5a9c', '#6b4a2f', '#8a5c2d'];
                const color = bookColors[i % bookColors.length];
                const height = 135 + (i % 4) * 8;

                return (
                  <button
                    key={item.id}
                    className="library-book"
                    style={{ background: color, height }}
                    onClick={() => setOpenBook(item)}
                    title={`${item.title} — Created by ${item.author}`}
                  >
                    <span style={{ fontSize: '11px', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </span>
                    <span style={{ fontSize: '9px', opacity: 0.8, marginTop: '4px', display: 'block' }}>
                      {item.author}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="library-shelf-bar" />
          </div>

          {/* Classic House Shelves */}
          {defaultShelves.map((shelf) => (
            <div key={shelf.name} style={{ marginTop: '28px' }}>
              <div className="library-shelf-name">{shelf.name}</div>
              <div className="library-books-row">
                {shelf.books.map((bk) => (
                  <button
                    key={bk.t}
                    className="library-book"
                    style={{ background: bk.color, height: bk.height }}
                    onClick={() => setOpenBook({ title: bk.t, excerpt: bk.excerpt, author: 'Resident Collection' })}
                  >
                    {bk.t}
                  </button>
                ))}
              </div>
              <div className="library-shelf-bar" />
            </div>
          ))}
        </div>

        {/* Open Book Modal / View */}
        {openBook && (
          <div className="library-open-wrap" style={{ marginTop: '40px' }}>
            <div className="library-open-book">
              <div className="library-open-left">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted-3)' }}>
                  SAHITYA ARCHIVE
                </div>
                <div style={{ fontSize: 'clamp(20px, 3.5vw, 28px)', fontWeight: 600, marginTop: '12px', color: 'var(--ink)' }}>
                  {openBook.title}
                </div>
                <div style={{ fontFamily: 'var(--font-hand)', fontSize: '20px', color: 'var(--accent)', marginTop: '8px' }}>
                  Created by {openBook.author || 'Resident'}
                </div>
                {openBook.location && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '6px' }}>
                    📍 {openBook.location}
                  </div>
                )}
                {openBook.username && (
                  <button
                    onClick={() => { setOpenBook(null); go('profile'); }}
                    style={{
                      background: 'none', border: 'none', color: 'var(--gold)',
                      fontFamily: 'var(--font-mono)', fontSize: '10px', cursor: 'pointer',
                      marginTop: '12px', padding: 0, textDecoration: 'underline'
                    }}
                  >
                    view creator card →
                  </button>
                )}
              </div>

              <div className="library-open-spine" />

              <div className="library-open-right">
                <p style={{ margin: 0, fontStyle: 'italic', fontSize: '18px', lineHeight: '1.9', color: 'var(--ink-soft)' }}>
                  "{openBook.excerpt || openBook.description}"
                </p>
                <div style={{ textAlign: 'right', marginTop: '24px' }}>
                  <button className="btn-outline" onClick={() => setOpenBook(null)}>
                    SHELVE VOLUME
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
