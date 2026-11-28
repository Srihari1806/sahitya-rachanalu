import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const LETTER_TYPES = [
  { id: 'love', label: 'Love', telugu: 'ప్రేమ లేఖ', greeting: 'my dearest —', seal: '#9c3d2e' },
  { id: 'gratitude', label: 'Gratitude', telugu: 'కృతజ్ఞత', greeting: 'thank you, truly —', seal: '#3f6b52' },
  { id: 'friendship', label: 'Friendship', telugu: 'స్నేహం', greeting: 'my dear friend —', seal: '#c9a15a' },
  { id: 'farewell', label: 'Farewell', telugu: 'వీడ్కోలు', greeting: 'before I go —', seal: '#6b4a2f' },
  { id: 'apology', label: 'Apology', telugu: 'క్షమాపణ', greeting: 'forgive me —', seal: '#7d5a9c' },
  { id: 'myself', label: 'Letter to myself', telugu: 'నాకో ఉత్తరం', greeting: 'little one, to the one who persevered —', seal: '#2f2a24' }
];

const WAX_SEALS = [
  { name: 'SR Monogram', mark: 'SR' },
  { name: 'Ink Feather', mark: '🖋️' },
  { name: 'Wax Rose', mark: '🌹' },
  { name: 'Heart', mark: '❤️' },
  { name: 'Banyan Leaf', mark: '🍃' }
];

export default function PostOffice() {
  const { go } = useHouse();
  const [selectedType, setSelectedType] = useState(LETTER_TYPES[0]);
  const [recipient, setRecipient] = useState('');
  const [postText, setPostText] = useState('');
  const [psText, setPsText] = useState('');
  const [selectedSeal, setSelectedSeal] = useState(WAX_SEALS[0]);
  const [visibility, setVisibility] = useState('private');
  const [sealedLetter, setSealedLetter] = useState(null);
  const [recentLetters, setRecentLetters] = useState([]);
  const [autosaveMsg, setAutosaveMsg] = useState('Drying slowly…');

  useEffect(() => {
    async function loadLetters() {
      const data = await dataService.getLetters();
      setRecentLetters(data);
    }
    loadLetters();
  }, []);

  async function handleSealLetter() {
    if (!postText.trim()) return;

    const created = await dataService.createLetter({
      letter_type: selectedType.id,
      recipient: recipient.trim() || 'A recipient unnamed',
      greeting: selectedType.greeting,
      body: postText,
      ps: psText.trim() || null,
      seal_color: selectedType.seal,
      is_sealed: true,
      visibility
    });

    setSealedLetter(created);
    setRecentLetters((prev) => [created, ...prev]);
  }

  function handleWriteAnother() {
    setSealedLetter(null);
    setPostText('');
    setPsText('');
    setRecipient('');
  }

  return (
    <div className="room-page post-page" data-screen-label="Post Office">
      <div className="post-inner" style={{ maxWidth: 880, margin: '0 auto' }}>

        {/* Header */}
        <div className="room-eyebrow">ROOM 11 · WRITERS' ROOM</div>
        <h2 className="room-title">The Post Office</h2>
        <div className="room-telugu">తపాలా కార్యాలయం</div>
        <p className="room-desc">
          Love, gratitude, friendship, farewell, apology, or a letter to yourself. Write it properly, then seal it in wax.
        </p>

        {/* Letter Type Chips (All 6 Types) */}
        <div className="post-chips-row" style={{ marginTop: '24px' }}>
          {LETTER_TYPES.map((lt) => (
            <button
              key={lt.id}
              className={`chip ${selectedType.id === lt.id ? 'active' : ''}`}
              onClick={() => { setSelectedType(lt); setSealedLetter(null); }}
            >
              {lt.label} · <span style={{ fontFamily: 'var(--font-telugu)', fontSize: '13px' }}>{lt.telugu}</span>
            </button>
          ))}
        </div>

        {!sealedLetter ? (
          <div className="writing-card" style={{ marginTop: '26px' }}>

            {/* Recipient Input */}
            <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}>
                TO / ఎవరికి:
              </span>
              <input
                className="account-input"
                style={{ flex: 1, minWidth: '200px' }}
                placeholder="Name of recipient or yourself…"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />

              <select
                style={{
                  padding: '8px 12px', background: '#fffaf0', border: '1px solid var(--border)',
                  borderRadius: '3px', fontSize: '12px', fontFamily: 'var(--font-mono)'
                }}
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
              >
                <option value="private">Private 🔒 (Only you)</option>
                <option value="unlisted">Unlisted 🔗 (Shareable link)</option>
                <option value="public">Public 🌐 (Library shelf)</option>
              </select>
            </div>

            {/* Greeting */}
            <div className="post-greeting" style={{ fontFamily: 'var(--font-hand)', fontSize: '24px', color: selectedType.seal }}>
              {selectedType.greeting}
            </div>

            {/* Letter Area */}
            <textarea
              className="writing-textarea"
              style={{ height: '220px', lineHeight: '1.8' }}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Take your time. The ink dries slowly here, and every word stays…"
              spellCheck={false}
            />

            {/* Postscript */}
            <div style={{ marginTop: '14px' }}>
              <input
                className="account-input"
                style={{ width: '100%', fontStyle: 'italic' }}
                placeholder="P.S. (optional postscript)…"
                value={psText}
                onChange={(e) => setPsText(e.target.value)}
              />
            </div>

            {/* Wax Stamp Selector */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)' }}>WAX STAMP:</span>
                {WAX_SEALS.map((ws) => (
                  <button
                    key={ws.name}
                    onClick={() => setSelectedSeal(ws)}
                    style={{
                      padding: '4px 10px', borderRadius: '3px',
                      background: selectedSeal.name === ws.name ? selectedType.seal : '#f4ecd8',
                      color: selectedSeal.name === ws.name ? '#fff' : 'var(--ink)',
                      border: '1px solid var(--border)', cursor: 'pointer', fontSize: '12px'
                    }}
                  >
                    {ws.mark}
                  </button>
                ))}
              </div>

              <button
                className="btn-solid-sm"
                style={{ background: selectedType.seal, padding: '10px 24px', fontSize: '13px' }}
                onClick={handleSealLetter}
              >
                SEAL WITH WAX ✉️
              </button>
            </div>

          </div>
        ) : (
          /* Sealed Envelope Presentation */
          <div className="post-sealed" style={{ marginTop: '36px' }}>
            <div className="post-envelope" style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.18)' }}>
              <div className="post-wax-seal" style={{ background: selectedType.seal }}>
                {selectedSeal.mark}
              </div>
            </div>
            <div className="post-sealed-label" style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', marginTop: '16px' }}>
              Sealed &amp; resting on your desk in My Room
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>
              TO {sealedLetter.recipient} · {visibility.toUpperCase()}
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
              <button className="btn-outline" onClick={handleWriteAnother}>
                WRITE ANOTHER LETTER
              </button>
              <button className="btn-solid-sm" onClick={() => go('myroom')}>
                RETURN TO MY ROOM →
              </button>
            </div>
          </div>
        )}

        {/* Previously Written Letters */}
        {recentLetters.length > 0 && (
          <div style={{ marginTop: '54px', borderTop: '1px solid var(--border)', paddingTop: '28px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '16px' }}>
              LETTERS PRESERVED ON YOUR SHELF ({recentLetters.length})
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {recentLetters.map((l) => (
                <div
                  key={l.id}
                  style={{
                    background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '4px', padding: '16px', position: 'relative'
                  }}
                >
                  <div style={{
                    position: 'absolute', top: '12px', right: '12px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: l.seal_color || '#9c3d2e'
                  }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase' }}>
                    {l.letter_type}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', margin: '4px 0 6px' }}>
                    To {l.recipient || 'A Friend'}
                  </h4>
                  <p style={{ fontStyle: 'italic', fontSize: '13px', lineHeight: '1.6', color: 'var(--ink-soft)', margin: 0 }}>
                    "{l.body.slice(0, 80)}…"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
