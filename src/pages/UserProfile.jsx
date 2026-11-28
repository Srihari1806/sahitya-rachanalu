import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

export default function UserProfile({ username = 'srihari' }) {
  const { go } = useHouse();
  const [profile, setProfile] = useState(null);
  const [publicCreations, setPublicCreations] = useState([]);

  useEffect(() => {
    async function loadUser() {
      const p = await dataService.getCurrentProfile();
      setProfile(p);
      const creations = await dataService.getPublicCreations();
      setPublicCreations(creations);
    }
    loadUser();
  }, [username]);

  const name = profile?.display_name || 'Resident';
  const bio = profile?.bio || 'Resident of Sahitya Rachanalu. Writing, remembering, and keeping words safe.';

  return (
    <div className="room-page profile-page" data-screen-label="User Profile">
      <div style={{ maxWidth: 840, margin: '0 auto' }}>

        {/* Back Link */}
        <div style={{ marginBottom: '24px' }}>
          <button
            onClick={() => go('home')}
            style={{
              background: 'none', border: 'none', color: 'var(--muted)',
              fontFamily: 'var(--font-mono)', fontSize: '11px', cursor: 'pointer', letterSpacing: '1px'
            }}
          >
            ← BACK TO THE HOUSE
          </button>
        </div>

        {/* Literary Creator Card */}
        <div style={{
          background: 'var(--paper-cream)',
          border: '1px solid var(--border-2)',
          borderRadius: '4px',
          padding: 'clamp(24px, 4vw, 44px)',
          boxShadow: '0 12px 36px rgba(47,42,36,0.12)',
          position: 'relative',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 28px, rgba(160,120,100,0.06) 28px 29px)'
        }}>

          {/* Card Top Stamp */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <div style={{
                width: '68px', height: '68px', borderRadius: '50%',
                background: 'var(--accent)', color: '#f8f0de',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 'bold',
                boxShadow: '0 4px 14px rgba(138,75,42,0.3)'
              }}>
                {name.charAt(0).toUpperCase()}
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', letterSpacing: '2px' }}>
                  RESIDENT WRITER · /u/{profile?.username || username}
                </div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', margin: '2px 0', color: 'var(--ink)' }}>
                  {name}
                </h2>
                <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '15px', color: 'var(--gold)' }}>
                  సాహిత్య నివాసి · 2026 నుండి
                </div>
              </div>
            </div>

            <div style={{
              border: '1px solid var(--border)', borderRadius: '3px', padding: '6px 12px',
              fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)',
              background: '#fcf8ee'
            }}>
              LIBRARY CARD № 007
            </div>
          </div>

          {/* Bio */}
          <p style={{
            fontStyle: 'italic', fontSize: '17px', lineHeight: '1.8',
            color: 'var(--ink-soft)', margin: '0 0 24px', maxWidth: '620px'
          }}>
            "{bio}"
          </p>

          {/* Rooms Used Badges */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '4px 10px', background: '#eee3cb', borderRadius: '2px' }}>
              ✍️ WRITERS' ROOM
            </span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '4px 10px', background: '#eee3cb', borderRadius: '2px' }}>
              📔 JOURNAL ROOM
            </span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '4px 10px', background: '#eee3cb', borderRadius: '2px' }}>
              📸 MEMORY ROOM
            </span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', padding: '4px 10px', background: '#eee3cb', borderRadius: '2px' }}>
              🎬 CINEMA ROOM
            </span>
          </div>

          {/* Public Works on the Shelf */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px',
              color: 'var(--accent)', marginBottom: '16px'
            }}>
              PUBLIC WORKS IN THE LIBRARY ({publicCreations.length})
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              {publicCreations.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '4px', padding: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    {item.type} · {item.date}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', margin: '4px 0 8px', color: 'var(--ink)' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontStyle: 'italic', fontSize: '13px', lineHeight: '1.6', color: 'var(--ink-soft)', margin: 0 }}>
                    "{item.excerpt}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
