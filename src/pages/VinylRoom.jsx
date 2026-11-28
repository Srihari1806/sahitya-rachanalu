import React from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { lyrics } from '../data/content.js';

export default function VinylRoom() {
  const { state, update } = useHouse();
  const playing = state.vinylRoom;

  return (
    <div className="room-page vinylroom-page dark-room" data-screen-label="Vinyl Room">
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 14</div>
        <h2 className="room-title">The Vinyl Room</h2>
        <div className="room-telugu">గ్రామఫోన్ గది</div>
        <p className="room-desc">The needle drops… and the lyrics surface, line by line.</p>

        <div className="vinylroom-row">
          <div className="vinylroom-player">
            <div className="vinylroom-disc-wrap">
              <div className="vinylroom-disc" style={{ animationPlayState: playing ? 'running' : 'paused' }}>
                <div className="vinylroom-disc-label">SAHITYA<br />RECORDS</div>
              </div>
              <div className="vinylroom-pin" />
              <div className="vinylroom-arm" style={{ transform: playing ? 'rotate(26deg)' : 'rotate(-14deg)' }} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 18 }}>
              <button className="pill-outline-gold" onClick={() => update((s) => ({ vinylRoom: !s.vinylRoom }))}>
                {playing ? 'LIFT THE NEEDLE' : 'DROP THE NEEDLE'}
              </button>
            </div>
          </div>
          <div className="vinylroom-lyrics-card">
            <div className="vinylroom-lyrics-title">Song One · side A</div>
            <div className="vinylroom-lyrics-sub">LYRICS SURFACE AS IT SPINS</div>
            {lyrics.map((t, i) => (
              <div
                className="lyric-line"
                key={i}
                style={{
                  opacity: playing ? undefined : .18,
                  animation: playing ? 'inkline 1.1s ease-out both' : 'none',
                  animationDelay: (i * 1.2 + 1.1) + 's'
                }}
              >
                {t}
              </div>
            ))}
            <p className="vinylroom-footnote">songs &amp; audiobooks dock here when you send the audio.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
