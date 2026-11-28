import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { lyrics } from '../data/content.js';
import { dataService } from '../services/dataService.js';

export default function ListeningRoom() {
  const { state, update, go } = useHouse();
  const { vinyl, cassette, ink } = state;
  const [spotifyItems, setSpotifyItems] = useState([]);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [memories, setMemories] = useState([]);
  const [attachModal, setAttachModal] = useState(null); // track object
  const [targetMemoryId, setTargetMemoryId] = useState('');
  const [attachSuccess, setAttachSuccess] = useState('');

  useEffect(() => {
    async function loadMusic() {
      const items = await dataService.getExternalItems('spotify');
      setSpotifyItems(items);
      const mems = await dataService.getMemories();
      setMemories(mems);
      if (mems.length > 0) setTargetMemoryId(mems[0].id);
    }
    loadMusic();
  }, []);

  async function handleAttachToMemory() {
    if (!attachModal || !targetMemoryId) return;
    await dataService.linkEntityToMemory(targetMemoryId, 'external_item', attachModal.id, 'soundtrack');
    setAttachSuccess(`Soundtrack attached to memory ✓`);
    setTimeout(() => {
      setAttachSuccess('');
      setAttachModal(null);
    }, 1800);
  }

  return (
    <div className="room-page audio-page dark-room" data-screen-label="Listening Room">
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>

        {/* Room Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="room-eyebrow">ROOM 04 · LISTENING ROOM</div>
            <h2 className="room-title">The Listening Room</h2>
            <div className="room-telugu">పాటలు · సాహిత్యం</div>
            <p className="room-desc">
              Give memories a soundtrack. Gramophone, cassette, inking lyrics, and authorized Spotify references.
            </p>
          </div>
          <button
            className="pill-outline-gold"
            onClick={() => go('vinyl')}
            style={{ fontSize: '12px', padding: '10px 18px' }}
          >
            🎼 VISIT THE VINYL ROOM →
          </button>
        </div>

        {/* Three Playback Concepts */}
        <div className="audio-grid" style={{ marginTop: '28px' }}>

          {/* Concept A: The Gramophone */}
          <div className="concept-card">
            <div className="concept-label">CONCEPT A · THE GRAMOPHONE</div>
            <div className="vinyl-disc" style={{ animationPlayState: vinyl ? 'running' : 'paused' }}>
              <div className="vinyl-disc-label">SAHITYA<br />SIDE A</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="concept-song-title">Monsoon Court</div>
              <div className="concept-song-sub">Charminar Rain · Raag Megh</div>
            </div>
            <button
              className="pill-outline-gold"
              onClick={() => update((s) => ({ vinyl: !s.vinyl }))}
            >
              {vinyl ? 'PAUSE' : 'PLAY RECORD'}
            </button>
          </div>

          {/* Concept B: The Cassette */}
          <div className="concept-card">
            <div className="concept-label">CONCEPT B · THE CASSETTE</div>
            <div className="cassette-body">
              <div className="cassette-title">college mixtape · 1999</div>
              <div className="cassette-reels">
                <div className="cassette-reel" style={{ animationPlayState: cassette ? 'running' : 'paused' }} />
                <div className="cassette-bar" />
                <div className="cassette-reel" style={{ animationPlayState: cassette ? 'running' : 'paused' }} />
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="concept-song-title">Side A · 4 songs</div>
              <div className="concept-song-sub">Ilaiyaraaja &amp; S.P.B. classics</div>
            </div>
            <button
              className="pill-outline-gold"
              onClick={() => update((s) => ({ cassette: !s.cassette }))}
            >
              {cassette ? 'PAUSE TAPE' : 'PLAY CASSETTE'}
            </button>
          </div>

          {/* Concept C: Inked Lyrics */}
          <div className="concept-card">
            <div className="concept-label">CONCEPT C · INKED LYRICS</div>
            <div className="ink-card">
              <div className="ink-verse-label">verse one</div>
              {lyrics.map((t, i) => (
                <div
                  className="lyric-line"
                  key={i}
                  style={{
                    opacity: ink ? undefined : 0.25,
                    animation: ink ? 'inkline 1s ease-out both' : 'none',
                    animationDelay: (i * 1.1) + 's'
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="concept-song-title">Lines that write themselves</div>
              <div className="concept-song-sub">each lyric inks in as it is sung</div>
            </div>
            <button
              className="pill-outline-gold"
              onClick={() => update((s) => ({ ink: !s.ink }))}
            >
              {ink ? 'RESET' : 'SING'}
            </button>
          </div>

        </div>

        {/* SPOTIFY INTEGRATION SECTION */}
        <div style={{
          marginTop: '44px', padding: '32px',
          background: '#1d1728', border: '1px solid #3d3350',
          borderRadius: '6px', boxShadow: '0 12px 36px rgba(0,0,0,0.4)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#1DB954', letterSpacing: '2px' }}>
                SPOTIFY SOUNDTRACKS &amp; MEMORY REFERENCES
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#e8e2d5', margin: '4px 0' }}>
                Songs Tied to Memories
              </h3>
            </div>
            <button
              className="btn-outline"
              onClick={() => go('connections')}
              style={{ fontSize: '11px', padding: '6px 14px' }}
            >
              ⚙️ MANAGE SPOTIFY CONNECTION
            </button>
          </div>

          <p style={{ fontStyle: 'italic', fontSize: '14px', color: '#b9b1cf', margin: '0 0 24px', lineHeight: '1.6' }}>
            Spotify brings authorized music references into your rooms. You can attach any track to a personal memory so that whenever you open that memory in the drawer, its song is waiting for you.
          </p>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'
          }}>
            {spotifyItems.map((track) => (
              <div
                key={track.id}
                style={{
                  background: '#251e33', border: '1px solid #3c3252',
                  borderRadius: '4px', padding: '16px',
                  display: 'flex', gap: '14px', alignItems: 'center'
                }}
              >
                <img
                  src={track.thumbnail_url}
                  alt={track.title}
                  style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '3px' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '16px', color: '#e8e2d5', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {track.title}
                  </div>
                  <div style={{ fontSize: '13px', color: '#9d92b5', marginBottom: '8px' }}>
                    {track.description}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: 'var(--font-mono)', fontSize: '10px',
                        color: '#1DB954', textDecoration: 'none'
                      }}
                    >
                      OPEN IN SPOTIFY ↗
                    </a>
                    <button
                      onClick={() => setAttachModal(track)}
                      style={{
                        background: 'none', border: 'none',
                        fontFamily: 'var(--font-mono)', fontSize: '10px',
                        color: 'var(--gold)', cursor: 'pointer', textDecoration: 'underline', padding: 0
                      }}
                    >
                      + ATTACH TO MEMORY
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ATTACH TRACK TO MEMORY MODAL */}
      {attachModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(15, 12, 22, 0.85)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: '#282136', border: '1px solid #4a3f62',
            maxWidth: '440px', width: '100%', borderRadius: '4px', padding: '26px',
            color: '#e8e2d5'
          }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: '0 0 8px' }}>
              Give a Memory a Soundtrack
            </h4>
            <p style={{ fontSize: '14px', color: '#b9b1cf', margin: '0 0 16px' }}>
              Attaching <strong>"{attachModal.title}"</strong> to your personal memory.
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#a79abf', marginBottom: '4px' }}>
                SELECT MEMORY FROM YOUR DRAWER:
              </label>
              <select
                style={{
                  width: '100%', padding: '10px', background: '#1c1727',
                  border: '1px solid #4a3f62', color: '#e8e2d5', borderRadius: '3px'
                }}
                value={targetMemoryId}
                onChange={(e) => setTargetMemoryId(e.target.value)}
              >
                {memories.map((m) => (
                  <option key={m.id} value={m.id}>{m.title} ({m.memory_date})</option>
                ))}
              </select>
            </div>

            {attachSuccess && (
              <div style={{ color: 'var(--gold)', fontSize: '13px', fontStyle: 'italic', marginBottom: '14px' }}>
                {attachSuccess}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn-outline" onClick={() => setAttachModal(null)}>CANCEL</button>
              <button className="btn-solid" onClick={handleAttachToMemory}>LINK TO MEMORY</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
