import React, { useRef } from 'react';
import { useHouse } from '../context/HouseContext.jsx';

export default function ThePlatform() {
  const { state, update, flashMsg } = useHouse();
  const fromRef = useRef(null);
  const toRef = useRef(null);
  const noteRef = useRef(null);

  function punchTicket() {
    const from = (fromRef.current?.value || '').trim();
    const to = (toRef.current?.value || '').trim();
    const note = (noteRef.current?.value || '').trim();
    if (!from || !to) {
      update({ savedMsg: 'where from, where to? ~' });
      flashMsg();
      return;
    }
    update((s) => ({
      tickets: [{ from, to, note, date: new Date().toLocaleDateString('en-GB'), no: 100 + s.tickets.length + 1 }, ...s.tickets].slice(0, 20),
      savedMsg: 'ticket punched ✓'
    }));
    if (fromRef.current) fromRef.current.value = '';
    if (toRef.current) toRef.current.value = '';
    if (noteRef.current) noteRef.current.value = '';
    flashMsg();
  }

  return (
    <div className="room-page platform-page" data-screen-label="The Platform">
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 19</div>
        <h2 className="room-title">🚂 The Platform</h2>
        <div className="room-telugu">ప్లాట్‌ఫారం</div>
        <p className="room-desc">Every train is a new journey. Keep your travels as ticket stubs.</p>

        <div className="platform-banner">
          <div className="platform-banner-label">PLATFORM No. 1 · ALL JOURNEYS HALT HERE</div>
          <div className="platform-banner-hand">🚂 next departure: yours</div>
        </div>

        <div className="platform-form">
          <div className="platform-route-row">
            <input ref={fromRef} className="platform-input" placeholder="from…" spellCheck={false} />
            <div style={{ alignSelf: 'center', fontSize: 20 }}>→</div>
            <input ref={toRef} className="platform-input" placeholder="to…" spellCheck={false} />
          </div>
          <input ref={noteRef} className="platform-note-input" placeholder="one line about the journey — window seat? who was there?" spellCheck={false} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16 }}>
            <button className="btn-solid-sm" onClick={punchTicket}>PUNCH THE TICKET 🎫</button>
            <span className="saved-msg">{state.savedMsg}</span>
          </div>
        </div>

        {state.tickets.length > 0 && (
          <div className="platform-tickets">
            {state.tickets.map((tk, i) => (
              <div className="platform-ticket" key={i}>
                <div className="platform-ticket-body">
                  <div className="platform-ticket-route">{tk.from} → {tk.to}</div>
                  <div className="platform-ticket-note">{tk.note}</div>
                </div>
                <div className="platform-ticket-stub">
                  <span style={{ fontSize: 10, letterSpacing: 1 }}>№ {tk.no}</span>
                  <span style={{ fontSize: 11 }}>{tk.date}</span>
                  <span style={{ fontSize: 14 }}>🎫</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
