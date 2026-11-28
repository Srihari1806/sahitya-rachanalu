import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';
import { tmdbService } from '../services/tmdbService.js';

export default function FilmArchive() {
  const { go } = useHouse();
  const [activeTab, setActiveTab] = useState('diary'); // 'diary' | 'watchlist' | 'collections' | 'discover'
  const [diaryEntries, setDiaryEntries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [logModalMovie, setLogModalMovie] = useState(null);
  const [logStatus, setLogStatus] = useState('watched');
  const [logRating, setLogRating] = useState(5);
  const [logReview, setLogReview] = useState('');
  const [logTags, setLogTags] = useState('');
  const [logAttachMemory, setLogAttachMemory] = useState(true);
  const [memoryTitle, setMemoryTitle] = useState('');
  const [savedSuccess, setSavedSuccess] = useState('');

  useEffect(() => {
    async function loadDiary() {
      const entries = await dataService.getCinemaEntries();
      setDiaryEntries(entries);
    }
    loadDiary();
  }, []);

  useEffect(() => {
    async function search() {
      const res = await tmdbService.searchMovies(searchQuery);
      setSearchResults(res);
    }
    search();
  }, [searchQuery]);

  async function handleSaveFilmEntry() {
    if (!logModalMovie) return;
    const tagsArray = logTags.split(',').map((t) => t.trim()).filter(Boolean);

    const createdEntry = await dataService.addMovieToDiary(logModalMovie, {
      status: logStatus,
      rating: logRating,
      watch_date: new Date().toISOString().split('T')[0],
      review: logReview,
      personal_tags: tagsArray,
      visibility: 'public'
    });

    if (logAttachMemory && memoryTitle.trim()) {
      await dataService.createMemory(
        {
          title: memoryTitle.trim(),
          description: `Movie night: watched "${logModalMovie.title}". ${logReview.slice(0, 100)}`,
          memory_date: new Date().toISOString().split('T')[0],
          cover_media_url: tmdbService.getImageUrl(logModalMovie.backdrop_path || logModalMovie.poster_path),
          visibility: 'private'
        },
        [
          {
            entity_type: 'movie',
            entity_id: createdEntry.movie_id,
            relationship: 'watched together'
          }
        ]
      );
    }

    const updated = await dataService.getCinemaEntries();
    setDiaryEntries(updated);
    setLogModalMovie(null);
    setLogReview('');
    setLogTags('');
    setMemoryTitle('');
    setSavedSuccess('Film logged into your personal cinema diary ✓');
    setTimeout(() => setSavedSuccess(''), 3000);
  }

  return (
    <div className="room-page film-page dark-room" data-screen-label="Film Archive">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Projector Room Header */}
        <div className="room-eyebrow">ROOM 13 · CINEMA ROOM</div>
        <h2 className="room-title">The Film Archive</h2>
        <div className="room-telugu">చలనచిత్ర భాండాగారం</div>
        <p className="room-desc">
          An old projector room. Not a social leaderboard, but your personal relationship with cinema. Powered by TMDB.
        </p>

        {/* Projector Visual Effect */}
        <div className="film-projector-row" style={{ margin: '24px auto 32px' }}>
          <div className="film-projector-body">
            <div className="film-projector-reel" style={{ left: 16 }} />
            <div className="film-projector-reel" style={{ left: 62 }} />
            <div className="film-projector-lens" />
          </div>
          <div className="film-beam" />
        </div>

        {/* Room Navigation Tabs */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '10px',
          marginBottom: '32px', flexWrap: 'wrap'
        }}>
          <button
            className={`pill-outline-gold ${activeTab === 'diary' ? 'active' : ''}`}
            onClick={() => setActiveTab('diary')}
            style={{ background: activeTab === 'diary' ? 'var(--gold)' : 'transparent', color: activeTab === 'diary' ? '#2f2a24' : '#e8e2d5' }}
          >
            🎬 MY CINEMA DIARY ({diaryEntries.filter((e) => e.status === 'watched').length})
          </button>
          <button
            className={`pill-outline-gold ${activeTab === 'watchlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('watchlist')}
            style={{ background: activeTab === 'watchlist' ? 'var(--gold)' : 'transparent', color: activeTab === 'watchlist' ? '#2f2a24' : '#e8e2d5' }}
          >
            🎟️ WATCHLIST ({diaryEntries.filter((e) => e.status === 'watchlist').length})
          </button>
          <button
            className={`pill-outline-gold ${activeTab === 'discover' ? 'active' : ''}`}
            onClick={() => setActiveTab('discover')}
            style={{ background: activeTab === 'discover' ? 'var(--gold)' : 'transparent', color: activeTab === 'discover' ? '#2f2a24' : '#e8e2d5' }}
          >
            🔍 SEARCH &amp; LOG FILMS
          </button>
          <button
            className="pill-outline-gold"
            onClick={() => go('dialogue')}
            style={{ borderColor: 'var(--border)' }}
          >
            🎭 THE DIALOGUE ROOM →
          </button>
        </div>

        {savedSuccess && (
          <div style={{ textAlign: 'center', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '18px' }}>
            {savedSuccess}
          </div>
        )}

        {/* TAB 1: CINEMA DIARY */}
        {activeTab === 'diary' && (
          <div>
            {diaryEntries.filter((e) => e.status === 'watched').length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px', color: '#b9b1cf', fontStyle: 'italic' }}>
                "The screen is dark. Search for a film to log your first watch and review."
                <div style={{ marginTop: '16px' }}>
                  <button className="btn-solid-sm" onClick={() => setActiveTab('discover')}>
                    LOG YOUR FIRST FILM
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px'
              }}>
                {diaryEntries.filter((e) => e.status === 'watched').map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      background: '#231e2e', border: '1px solid #3b3550',
                      borderRadius: '4px', padding: '18px',
                      display: 'flex', gap: '16px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)'
                    }}
                  >
                    <img
                      src={tmdbService.getImageUrl(entry.movie?.poster_path, 'w185')}
                      alt={entry.movie?.title}
                      style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '3px', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--gold)', letterSpacing: '1px' }}>
                        WATCHED · {entry.watch_date}
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: '#e8e2d5', margin: '4px 0 2px' }}>
                        {entry.movie?.title}
                      </h4>
                      <div style={{ color: '#ffd700', fontSize: '14px', marginBottom: '8px' }}>
                        {'★'.repeat(Math.round(entry.rating || 5))}
                        <span style={{ color: '#6e6785', fontSize: '12px', marginLeft: '6px' }}>
                          {entry.movie?.director && `dir. ${entry.movie.director}`}
                        </span>
                      </div>
                      <p style={{ fontStyle: 'italic', fontSize: '13px', lineHeight: '1.6', color: '#ccc4dc', margin: '0 0 8px' }}>
                        "{entry.review}"
                      </p>
                      {entry.personal_tags && entry.personal_tags.length > 0 && (
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {entry.personal_tags.map((t) => (
                            <span key={t} style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--gold)', background: '#2f2840', padding: '2px 6px', borderRadius: '2px' }}>
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: WATCHLIST */}
        {activeTab === 'watchlist' && (
          <div style={{ textAlign: 'center', padding: '20px', color: '#e8e2d5' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '2px', color: 'var(--gold)', marginBottom: '14px' }}>
              FILMS HELD IN RESERVE
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
              {diaryEntries.filter((e) => e.status === 'watchlist').map((entry) => (
                <div key={entry.id} style={{ background: '#231e2e', border: '1px solid #3b3550', borderRadius: '4px', padding: '14px' }}>
                  <img
                    src={tmdbService.getImageUrl(entry.movie?.poster_path, 'w300')}
                    alt={entry.movie?.title}
                    style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '3px', marginBottom: '10px' }}
                  />
                  <div style={{ fontWeight: 600, fontSize: '16px' }}>{entry.movie?.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{entry.movie?.release_date?.split('-')[0]}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DISCOVER & TMDB SEARCH */}
        {activeTab === 'discover' && (
          <div>
            <div style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
              <input
                className="account-input"
                style={{
                  width: '100%', padding: '12px 18px', fontSize: '16px',
                  background: '#241d2b', border: '1px solid #4a3e5c', color: '#f3e8cf'
                }}
                placeholder="search TMDB cinema catalog (e.g. Interstellar, Mayabazar, Casablanca)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#9d94b8', textAlign: 'right', marginTop: '6px' }}>
                POWERED BY THE MOVIE DATABASE (TMDB) · NO LETTERBOXD REQUIRED
              </div>
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '22px'
            }}>
              {searchResults.map((m) => (
                <div
                  key={m.tmdb_id}
                  style={{
                    background: '#201b2a', border: '1px solid #3b334d',
                    borderRadius: '4px', padding: '14px',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
                  }}
                >
                  <div>
                    <img
                      src={tmdbService.getImageUrl(m.poster_path, 'w300')}
                      alt={m.title}
                      style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '3px', marginBottom: '12px' }}
                    />
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, color: '#e8e2d5' }}>
                      {m.title}
                    </div>
                    {m.original_title && m.original_title !== m.title && (
                      <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '14px', color: 'var(--gold)', marginBottom: '4px' }}>
                        {m.original_title}
                      </div>
                    )}
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#9d94b8', marginBottom: '8px' }}>
                      {m.release_date?.split('-')[0]} · {m.director}
                    </div>
                    <p style={{ fontSize: '12px', color: '#b9b1cf', lineHeight: '1.5', margin: '0 0 14px' }}>
                      {m.overview?.slice(0, 100)}…
                    </p>
                  </div>

                  <button
                    className="pill-outline-gold"
                    style={{ width: '100%', padding: '7px' }}
                    onClick={() => {
                      setLogModalMovie(m);
                      setMemoryTitle(`Movie Night: ${m.title}`);
                    }}
                  >
                    + LOG TO DIARY
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* LOG TO CINEMA DIARY MODAL */}
      {logModalMovie && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(15, 12, 22, 0.85)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: '#282136', border: '1px solid #4a3f62',
            maxWidth: '520px', width: '100%', borderRadius: '4px', padding: '28px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)', color: '#e8e2d5'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--gold)', letterSpacing: '2px' }}>
                  LOGGING TO CINEMA DIARY
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', margin: '2px 0' }}>
                  {logModalMovie.title}
                </h3>
              </div>
              <button
                onClick={() => setLogModalMovie(null)}
                style={{ background: 'none', border: 'none', color: '#a79abf', fontSize: '20px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Status & Rating */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#a79abf', marginBottom: '4px' }}>
                  STATUS
                </label>
                <select
                  style={{
                    width: '100%', padding: '8px', background: '#1c1727', border: '1px solid #4a3f62',
                    color: '#e8e2d5', borderRadius: '3px', fontFamily: 'var(--font-mono)', fontSize: '12px'
                  }}
                  value={logStatus}
                  onChange={(e) => setLogStatus(e.target.value)}
                >
                  <option value="watched">Watched</option>
                  <option value="watchlist">Watchlist</option>
                  <option value="favourite">Favourite</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#a79abf', marginBottom: '4px' }}>
                  RATING
                </label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setLogRating(star)}
                      style={{
                        background: 'none', border: 'none', fontSize: '20px',
                        cursor: 'pointer', color: star <= logRating ? '#ffd700' : '#4d4663'
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Review */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#a79abf', marginBottom: '4px' }}>
                YOUR REFLECTION / REVIEW
              </label>
              <textarea
                style={{
                  width: '100%', height: '80px', padding: '10px',
                  background: '#1c1727', border: '1px solid #4a3f62',
                  color: '#e8e2d5', borderRadius: '3px', fontFamily: 'var(--font-serif)', fontSize: '15px'
                }}
                placeholder="Where were you when the film began? Who sat beside you?"
                value={logReview}
                onChange={(e) => setLogReview(e.target.value)}
              />
            </div>

            {/* Personal Tags */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: '#a79abf', marginBottom: '4px' }}>
                PERSONAL TAGS (comma separated)
              </label>
              <input
                style={{
                  width: '100%', padding: '8px', background: '#1c1727', border: '1px solid #4a3f62',
                  color: '#e8e2d5', borderRadius: '3px', fontFamily: 'var(--font-mono)', fontSize: '12px'
                }}
                placeholder="space, fatherhood, college, monsoon..."
                value={logTags}
                onChange={(e) => setLogTags(e.target.value)}
              />
            </div>

            {/* CINEMA -> MEMORY GRAPH LINKER */}
            <div style={{
              background: '#201a2d', border: '1px dashed #594a73',
              padding: '12px 14px', borderRadius: '4px', marginBottom: '20px'
            }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: 'var(--gold)' }}>
                <input
                  type="checkbox"
                  checked={logAttachMemory}
                  onChange={(e) => setLogAttachMemory(e.target.checked)}
                />
                <strong>ATTACH TO A PERSONAL MEMORY (Memory Graph)</strong>
              </label>
              {logAttachMemory && (
                <input
                  style={{
                    width: '100%', marginTop: '8px', padding: '6px 10px',
                    background: '#161220', border: '1px solid #4a3f62', color: '#e8e2d5',
                    borderRadius: '3px', fontSize: '13px'
                  }}
                  placeholder="Memory Title (e.g. Watched with Dad during college)..."
                  value={memoryTitle}
                  onChange={(e) => setMemoryTitle(e.target.value)}
                />
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setLogModalMovie(null)}>CANCEL</button>
              <button className="btn-solid" onClick={handleSaveFilmEntry}>KEEP IN CINEMA REEL</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
