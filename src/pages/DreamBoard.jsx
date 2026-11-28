import React from 'react';
import ImageSlot from '../components/ImageSlot.jsx';

export default function DreamBoard() {
  return (
    <div className="room-page dream-page" data-screen-label="Dream Board">
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="room-eyebrow">ROOM 16</div>
          <h2 className="room-title">The Dream Board</h2>
          <div className="room-telugu">కలల పలక</div>
          <p className="room-desc">Polaroids, quotes and lyrics — tied together with red thread.</p>
        </div>

        <div className="dream-board">
          <div className="dream-thread" style={{ left: '18%', top: '30%', width: '30%', transform: 'rotate(9deg)' }} />
          <div className="dream-thread" style={{ right: '16%', top: '34%', width: '26%', transform: 'rotate(-14deg)' }} />
          <div className="dream-thread" style={{ left: '34%', bottom: '26%', width: '30%', transform: 'rotate(-6deg)' }} />

          <div className="dream-row">
            <div className="dream-pin-photo" style={{ transform: 'rotate(-3deg)' }}>
              <div className="dream-pin" style={{ background: '#b3382c' }} />
              <ImageSlot id="dream-1" placeholder="a scene you loved" style={{ width: 210, height: 170 }} />
              <div className="dream-caption">that one frame</div>
            </div>

            <div className="dream-quote-card" style={{ transform: 'rotate(2deg)' }}>
              <div className="dream-pin" style={{ background: 'var(--gold)' }} />
              <div style={{ fontStyle: 'italic', fontSize: 18, lineHeight: 1.7, color: 'var(--ink-soft)' }}>"cinema is just memory, with a projector."</div>
            </div>

            <div className="dream-lyric-card" style={{ transform: 'rotate(-1.5deg)' }}>
              <div className="dream-pin" style={{ background: 'var(--green)' }} />
              <div style={{ fontFamily: 'var(--font-hand)', fontSize: 22, lineHeight: 1.5, color: 'var(--muted-2)' }}>నీ పాట నా గుండెలో —<br />still humming.</div>
            </div>

            <div className="dream-pin-photo" style={{ transform: 'rotate(2.5deg)' }}>
              <div className="dream-pin" style={{ background: '#b3382c' }} />
              <ImageSlot id="dream-2" placeholder="pin a photograph" style={{ width: 210, height: 170 }} />
              <div className="dream-caption">someday, this</div>
            </div>

            <div className="dream-list-card" style={{ transform: 'rotate(-2deg)' }}>
              <div className="dream-pin" style={{ background: 'var(--purple)' }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: 1, lineHeight: 1.8, color: 'var(--muted-2)' }}>finish the novel.<br />record song three.<br />write to the sea.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
