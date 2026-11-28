import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

export default function MyRoom() {
  const { state, go } = useHouse();
  const [profile, setProfile] = useState(null);
  const [memories, setMemories] = useState([]);
  const [journals, setJournals] = useState([]);
  const [letters, setLetters] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [cinema, setCinema] = useState([]);
  const [activeLamp, setActiveLamp] = useState(true);

  useEffect(() => {
    async function loadRoomArtifacts() {
      const p = await dataService.getCurrentProfile();
      const m = await dataService.getMemories();
      const j = await dataService.getJournalEntries();
      const l = await dataService.getLetters();
      const c = await dataService.getCinemaEntries();
      setProfile(p);
      setMemories(m);
      setJournals(j);
      setLetters(l);
      setCinema(c);
    }
    loadRoomArtifacts();
  }, []);

  const residentName = profile?.display_name || state.profile?.name || 'Resident';
  const latestMemory = memories[0];
  const latestJournal = journals[0];
  const latestLetter = letters[0];
  const latestCinema = cinema[0];

  return (
    <div className="room-page my-room-page" data-screen-label="My Room">
      <div style={{ maxWidth: 1140, margin: '0 auto' }}>

        {/* Room Atmosphere Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '32px',
          flexWrap: 'wrap', gap: '16px'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--accent)' }}>
              PERSONAL SANCTUARY · గది № 01
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 42px)', margin: '4px 0', color: 'var(--ink)' }}>
              {residentName}'s Study
            </h2>
            <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '18px', color: 'var(--gold)' }}>
              ఈ ఇల్లు నీదే — దాచుకున్నవి ఇక్కడే ఉంటాయి
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              className="btn-outline"
              onClick={() => go('connections')}
              style={{ fontSize: '12px', padding: '8px 16px' }}
            >
              📁 CONNECTIONS CABINET
            </button>
            <button
              className="btn-outline"
              onClick={() => setActiveLamp(!activeLamp)}
              style={{ fontSize: '12px', padding: '8px 14px' }}
            >
              {activeLamp ? '💡 LAMP ON' : '🕯️ LAMP OFF'}
            </button>
          </div>
        </div>

        {/* The Vintage Study Layout */}
        <div style={{
          background: activeLamp
            ? 'radial-gradient(ellipse at 50% 15%, #fbf4df 0%, #ede1c4 65%, #dfceaa 100%)'
            : 'radial-gradient(ellipse at 50% 15%, #2a2438 0%, #1e1929 70%, #15111d 100%)',
          border: '1px solid var(--border-2)',
          borderRadius: '6px',
          padding: 'clamp(20px, 4vw, 48px)',
          boxShadow: activeLamp
            ? '0 20px 60px rgba(100, 75, 45, 0.18), inset 0 0 100px rgba(220, 180, 120, 0.2)'
            : '0 20px 60px rgba(0, 0, 0, 0.6), inset 0 0 100px rgba(15, 10, 25, 0.8)',
          transition: 'background 0.8s ease, box-shadow 0.8s ease',
          position: 'relative'
        }}>

          {/* Desk Surface Hint */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: '28px', color: activeLamp ? 'var(--muted-2)' : '#a79abf',
            fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '1px'
          }}>
            <span>DESK OF KEEPING · {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>{memories.length} MEMORIES PRESERVED</span>
          </div>

          {/* The Physical Objects Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px'
          }}>

            {/* Object 1: The Writing Desk & Open Journal */}
            <div
              onClick={() => go('journal')}
              style={{
                background: activeLamp ? '#fdf9ee' : '#272033',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: 'var(--red)', color: '#fff', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                ON THE DESK
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>📔</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                The Open Journal
              </h4>
              {latestJournal ? (
                <div>
                  <div style={{ fontFamily: 'var(--font-hand)', fontSize: '18px', color: 'var(--accent)', marginBottom: '4px' }}>
                    "{latestJournal.title}"
                  </div>
                  <p style={{
                    fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6',
                    color: activeLamp ? 'var(--ink-soft)' : '#b9b1cf', margin: '0 0 14px'
                  }}>
                    {latestJournal.body.slice(0, 110)}…
                  </p>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    write next page →
                  </span>
                </div>
              ) : (
                <div style={{ fontStyle: 'italic', fontSize: '14px', color: activeLamp ? 'var(--muted)' : '#8a7fa6' }}>
                  A fresh, blank notebook lies open beneath the lamp.
                  <div style={{ marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    + begin your first entry
                  </div>
                </div>
              )}
            </div>

            {/* Object 2: The Wax-Sealed Envelope Stand */}
            <div
              onClick={() => go('post')}
              style={{
                background: activeLamp ? '#f8f0de' : '#241e30',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: 'var(--green)', color: '#fff', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                LETTERS &amp; SEALS
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>✉️</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                Letters Resting in Wax
              </h4>
              {latestLetter ? (
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent)', marginBottom: '6px' }}>
                    {latestLetter.letter_type.toUpperCase()} · TO {latestLetter.recipient || 'SOMEONE DEAR'}
                  </div>
                  <p style={{
                    fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6',
                    color: activeLamp ? 'var(--ink-soft)' : '#b9b1cf', margin: '0 0 14px'
                  }}>
                    "{latestLetter.greeting} {latestLetter.body.slice(0, 90)}…"
                  </p>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    open post office ({letters.length} kept) →
                  </span>
                </div>
              ) : (
                <div style={{ fontStyle: 'italic', fontSize: '14px', color: activeLamp ? 'var(--muted)' : '#8a7fa6' }}>
                  No unsent letters here. Fold your words into an envelope.
                  <div style={{ marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    + write a letter
                  </div>
                </div>
              )}
            </div>

            {/* Object 3: The Wooden Photo Frame (Central Memory) */}
            <div
              onClick={() => go('drawer')}
              style={{
                background: activeLamp ? '#fdf3ec' : '#2c1e28',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: 'var(--gold)', color: '#2f2a24', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                PINNED MEMORY
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>📸</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                The Memory Drawer
              </h4>
              {latestMemory ? (
                <div>
                  <div style={{
                    width: '100%', height: '110px', borderRadius: '3px',
                    backgroundImage: `url(${latestMemory.cover_media_url || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80'})`,
                    backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: '10px',
                    boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)'
                  }} />
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '16px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                    {latestMemory.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                    📍 {latestMemory.location || 'Undisclosed'} · {latestMemory.memory_date}
                  </div>
                </div>
              ) : (
                <div style={{ fontStyle: 'italic', fontSize: '14px', color: activeLamp ? 'var(--muted)' : '#8a7fa6' }}>
                  The wooden frame waits for an afternoon worth remembering.
                  <div style={{ marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    + save a memory
                  </div>
                </div>
              )}
            </div>

            {/* Object 4: The Gramophone & Listening Shelf */}
            <div
              onClick={() => go('audio')}
              style={{
                background: activeLamp ? '#f5ebd4' : '#201b2a',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: 'var(--purple)', color: '#fff', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                SOUNDTRACK
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎼</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                The Vinyl Turntable
              </h4>
              <p style={{
                fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6',
                color: activeLamp ? 'var(--ink-soft)' : '#b9b1cf', margin: '0 0 14px'
              }}>
                Connected to your listening room &amp; Spotify references. Needle rests above the groove.
              </p>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                enter listening room →
              </span>
            </div>

            {/* Object 5: Cinema Notebook */}
            <div
              onClick={() => go('film')}
              style={{
                background: activeLamp ? '#efe3cf' : '#231d2b',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: '#8a4b2a', color: '#fff', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                CINEMA DIARY
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎞️</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                Cinema Notebook
              </h4>
              {latestCinema ? (
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                    {latestCinema.movie?.title} {'★'.repeat(Math.round(latestCinema.rating || 5))}
                  </div>
                  <p style={{
                    fontStyle: 'italic', fontSize: '13px', lineHeight: '1.5',
                    color: activeLamp ? 'var(--ink-soft)' : '#b9b1cf', margin: '4px 0 10px'
                  }}>
                    "{latestCinema.review?.slice(0, 80)}…"
                  </p>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    view film archive ({cinema.length} logged) →
                  </span>
                </div>
              ) : (
                <div style={{ fontStyle: 'italic', fontSize: '14px', color: activeLamp ? 'var(--muted)' : '#8a7fa6' }}>
                  Log the films that kept you up late. Powered by TMDB.
                  <div style={{ marginTop: '12px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                    + log a film
                  </div>
                </div>
              )}
            </div>

            {/* Object 6: The Attic Door (Archived & Soft Deleted Items) */}
            <div
              onClick={() => go('attic')}
              style={{
                background: activeLamp ? '#e9ddc3' : '#1c1724',
                border: '1px dashed var(--border-2)',
                borderRadius: '4px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                position: 'absolute', top: '-10px', left: '20px',
                background: 'var(--muted)', color: '#fff', fontSize: '10px',
                fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', letterSpacing: '1px'
              }}>
                SECRET KEY
              </div>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🔑</div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 6px', color: activeLamp ? 'var(--ink)' : '#e8e2d5' }}>
                The Attic Stairs
              </h4>
              <p style={{
                fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6',
                color: activeLamp ? 'var(--ink-soft)' : '#b9b1cf', margin: '0 0 14px'
              }}>
                Every draft discarded, old letter put away, or archived memory sleeps safely under the rafters.
              </p>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--gold)' }}>
                climb to the attic →
              </span>
            </div>

          </div>

          {/* Quick Poetic Shelf Bar */}
          <div style={{
            marginTop: '36px', paddingTop: '20px',
            borderTop: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '14px'
          }}>
            <div style={{ fontStyle: 'italic', fontSize: '14px', color: activeLamp ? 'var(--muted-2)' : '#a79abf' }}>
              "A house for the things worth keeping." — everything here belongs to you alone.
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-solid-sm" onClick={() => go('journal')}>
                + WRITE A PAGE
              </button>
              <button className="btn-solid-sm" onClick={() => go('post')} style={{ background: 'var(--red)' }}>
                + SEAL A LETTER
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
