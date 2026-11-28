import React from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { wings } from '../data/content.js';

function Flap({ w, color }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0,
      borderLeft: `${w}px solid transparent`, borderRight: `${w}px solid transparent`,
      borderTop: `${Math.round(w * 0.7)}px solid ${color}`
    }} />
  );
}

function Door({ className, style, animation, onClick, w, h, bg, flapColor, sealColor, sealPos, sealSize, lines, rotate, label }) {
  return (
    <div className={className} style={{ ...style, animation }} onClick={onClick}>
      <div className="hero-door-env" style={{ width: w, height: h, background: bg, transform: rotate ? `rotate(${rotate}deg)` : undefined }}>
        <Flap w={w / 2} color={flapColor} />
        <div className="hero-seal" style={{ left: '50%', top: sealPos, width: sealSize, height: sealSize, marginLeft: -sealSize / 2, background: sealColor }} />
        {lines && lines.map((ln, i) => (
          <div key={i} style={{ position: 'absolute', right: 10 + (lines.length > 1 ? 0 : 0), bottom: ln.bottom, width: ln.w, height: 3, background: '#d9c9a6' }} />
        ))}
      </div>
      <div className="hero-door-label">{label}</div>
    </div>
  );
}

export default function Home() {
  const { go } = useHouse();

  return (
    <div data-screen-label="Home">
      <section className="home-hero">
        <Door
          className="hero-door hero-door-side"
          style={{ top: '13%', left: '7%' }}
          animation="drift1 12s ease-in-out infinite"
          onClick={() => go('letters')}
          w={132} h={88} bg="#f8f0de" flapColor="#ecdec1"
          sealColor="#9c3d2e" sealPos={37} sealSize={15}
          lines={[{ bottom: 22, w: 52 }, { bottom: 14, w: 38 }]}
          label="open-when letters"
        />
        <Door
          className="hero-door"
          style={{ top: '22%', right: '9%' }}
          animation="drift2 14s ease-in-out infinite"
          onClick={() => go('booth')}
          w={106} h={70} bg="#f6ecd6" flapColor="#eadbbd"
          sealColor="#7d5a9c" sealPos={29} sealSize={13}
          label="the photo booth"
        />
        <Door
          className="hero-door hero-door-side"
          style={{ bottom: '16%', left: '14%' }}
          animation="drift3 16s ease-in-out infinite"
          onClick={() => go('journal')}
          w={92} h={62} bg="#f8f0de" flapColor="#ecdec1"
          sealColor="#9c3d2e" sealPos={25} sealSize={11}
          label="journal pages"
        />
        <Door
          className="hero-door"
          style={{ bottom: '22%', right: '16%' }}
          animation="drift1 18s ease-in-out infinite"
          onClick={() => go('audio')}
          w={118} h={78} bg="#f5ebd4" flapColor="#e9dabb" rotate={5}
          sealColor="#3f6b52" sealPos={33} sealSize={14}
          lines={[{ bottom: 18, w: 46 }]}
          label="the listening room"
        />
        <Door
          className="hero-door hero-door-side"
          style={{ top: '52%', left: '3%' }}
          animation="drift2 20s ease-in-out infinite"
          onClick={() => go('scrap')}
          w={76} h={52} bg="#f6ecd6" flapColor="#eadbbd"
          sealColor="#9c3d2e" sealPos={21} sealSize={10}
          label="the scrapbook"
        />

        <div className="hero-center">
          <div className="hero-eyebrow">AN ONLINE HOUSE FOR LETTERS, LYRICS &amp; LATE-NIGHT INK</div>
          <h1 className="hero-title">సాహిత్య రచనలు</h1>
          <p className="hero-subtitle">Where every unsent letter finally finds a table to rest on.</p>
          <div className="hero-note">come in — the ink is still wet ~</div>
          <div className="hero-actions">
            <button className="btn-solid" onClick={() => go('type')}>ENTER THE STUDY</button>
            <button className="btn-ghost-link" onClick={() => go('audio')}>hear the songs →</button>
          </div>
        </div>
      </section>

      <section className="quote-banner">
        <div className="quote-banner-tel">అక్షరమే ఆత్మకు అద్దం</div>
        <div className="quote-banner-en">"the written letter is a mirror to the soul"</div>
      </section>

      <section className="rooms-section">
        <div className="rooms-section-head">
          <h2>Seven rooms of this house</h2>
          <div className="rooms-section-hint">each room holds its own tools — wander freely</div>
        </div>

        {wings.map((wing) => (
          <div className="wing-block" key={wing.name}>
            <div className="wing-head">
              <div className="wing-head-name">{wing.name}</div>
              <div className="wing-head-telugu">{wing.telugu}</div>
              <div className="wing-head-line" />
            </div>
            <div className="room-grid">
              {wing.rooms.map((room) => (
                <button key={room.id} className="room-card" onClick={() => go(room.id)}>
                  <div className="room-card-num">{room.num}</div>
                  <div className="room-card-title">{room.title}</div>
                  <div className="room-card-telugu">{room.telugu}</div>
                  <p className="room-card-desc">{room.desc}</p>
                  <div className="room-card-cta">open →</div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="staircase-card" onClick={() => go('secret')}>
          <div className="staircase-eyebrow">THE HIDDEN STAIRCASE</div>
          <div className="staircase-hint">there's a draught coming from behind the bookshelf…</div>
        </button>
      </section>

      <footer className="site-footer">
        <span>SAHITYA RACHANALU · EST. 2026</span>
        <span>written by hand, kept forever</span>
      </footer>
    </div>
  );
}
