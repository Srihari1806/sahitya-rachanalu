import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { openWhenLetters as defaultLetters } from '../data/content.js';
import { dataService } from '../services/dataService.js';

const SEAL_COLORS = [
  { name: 'Vermilion Red', hex: '#9c3d2e' },
  { name: 'Forest Green', hex: '#3f6b52' },
  { name: 'Royal Amethyst', hex: '#7d5a9c' },
  { name: 'Antique Gold', hex: '#c9a15a' },
  { name: 'Charcoal Wax', hex: '#2f2a24' }
];

const SUGGESTED_CONDITIONS = [
  'Open when you miss home',
  "Open when you can't sleep",
  'Open on my birthday',
  'Open after graduation',
  'Open when it rains',
  'Open when you feel like giving up',
  'Open when you finish your book'
];

export default function OpenWhenLetters() {
  const { state, update } = useHouse();
  const [userLetters, setUserLetters] = useState([]);
  const [activeLetter, setActiveLetter] = useState(null);
  const [createModal, setCreateModal] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [condition, setCondition] = useState(SUGGESTED_CONDITIONS[0]);
  const [unlockDate, setUnlockDate] = useState('');
  const [body, setBody] = useState('');
  const [ps, setPs] = useState('');
  const [sealColor, setSealColor] = useState(SEAL_COLORS[0].hex);

  useEffect(() => {
    async function loadLetters() {
      const allLetters = await dataService.getLetters();
      const openWhens = allLetters.filter((l) => l.letter_type === 'open_when');
      setUserLetters(openWhens);
    }
    loadLetters();
  }, []);

  async function handleSealLetter() {
    if (!body.trim()) return;

    const created = await dataService.createLetter({
      letter_type: 'open_when',
      recipient: recipient.trim() || 'Myself',
      greeting: condition,
      body,
      ps,
      seal_color: sealColor,
      unlock_date: unlockDate || null,
      unlock_condition: condition,
      is_sealed: true,
      visibility: 'private'
    });

    setUserLetters((prev) => [created, ...prev]);
    setCreateModal(false);
    setBody('');
    setPs('');
    setRecipient('');
  }

  function isLocked(letter) {
    if (!letter.unlock_date) return false;
    const today = new Date().toISOString().split('T')[0];
    return letter.unlock_date > today;
  }

  return (
    <div className="room-page letters-page" data-screen-label="Open-When Letters">
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>

        {/* Room Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="room-eyebrow">ROOM 05 · JOURNAL ROOM</div>
            <h2 className="room-title">Open-When Letters</h2>
            <div className="room-telugu">తెరవని ఉత్తరాలు</div>
            <p className="room-desc">
              Sealed letters for future days. Break a wax seal only when its moment arrives.
            </p>
          </div>
          <button
            className="btn-solid"
            onClick={() => setCreateModal(true)}
            style={{ padding: '10px 20px', fontSize: '13px', background: 'var(--red)' }}
          >
            + SEAL A NEW LETTER
          </button>
        </div>

        {/* Letters Grid */}
        <div className="letters-grid" style={{ marginTop: '36px' }}>
          {/* Default House Letters */}
          {defaultLetters.map((lc, i) => (
            <button
              key={`def-${i}`}
              className="letter-card"
              onClick={() => setActiveLetter({ ...lc, isDefault: true })}
            >
              <div className="letter-env">
                <div className="letter-seal" style={{ background: lc.seal }} />
              </div>
              <div className="letter-card-label">{lc.label}</div>
            </button>
          ))}

          {/* User's Created Letters */}
          {userLetters.map((ul) => {
            const locked = isLocked(ul);

            return (
              <button
                key={ul.id}
                className="letter-card"
                onClick={() => setActiveLetter({ ...ul, isUser: true })}
                style={{ position: 'relative' }}
              >
                <div className="letter-env" style={{ background: locked ? '#f0e6d2' : '#fcf6ec' }}>
                  <div className="letter-seal" style={{ background: ul.seal_color }}>
                    {locked ? '🔒' : 'SR'}
                  </div>
                </div>
                <div className="letter-card-label">
                  {ul.unlock_condition || ul.greeting || 'Open When...'}
                </div>
                {locked && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', marginTop: '2px' }}>
                    SEALED UNTIL {ul.unlock_date}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Letter Unfolded View */}
        {activeLetter && (
          <div className="letter-open-panel" style={{ marginTop: '40px' }}>
            {activeLetter.isUser && isLocked(activeLetter) ? (
              <div style={{ textAlign: 'center', padding: '30px 20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔒</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '2px', color: 'var(--red)', textTransform: 'uppercase' }}>
                  WAX SEAL UNBROKEN
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', margin: '10px 0', color: 'var(--ink)' }}>
                  "{activeLetter.unlock_condition || activeLetter.greeting}"
                </h3>
                <p style={{ fontStyle: 'italic', fontSize: '16px', color: 'var(--ink-soft)', maxWidth: '480px', margin: '0 auto 20px' }}>
                  This letter was sealed for a future afternoon. Its words are locked safely until <strong>{activeLetter.unlock_date}</strong>.
                </p>
                <button className="btn-outline" onClick={() => setActiveLetter(null)}>FOLD IT BACK</button>
              </div>
            ) : (
              <div>
                <div className="letter-open-label">
                  {activeLetter.label || activeLetter.unlock_condition || activeLetter.greeting} —
                </div>
                <p className="letter-open-body">
                  {activeLetter.body}
                </p>
                {activeLetter.ps && (
                  <div className="letter-open-ps">
                    P.S. {activeLetter.ps}
                  </div>
                )}
                <div style={{ textAlign: 'center', marginTop: 28 }}>
                  <button className="btn-outline" onClick={() => setActiveLetter(null)}>FOLD IT BACK</button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* SEAL AN OPEN-WHEN LETTER MODAL */}
      {createModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(24, 20, 38, 0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border)',
            maxWidth: '560px', width: '100%', borderRadius: '4px', padding: '32px',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '2px' }}>
                  POST &amp; WAX
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', margin: '2px 0' }}>
                  Seal an Open-When Letter
                </h3>
              </div>
              <button
                onClick={() => setCreateModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Condition / Prompt */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                OPEN WHEN… (CONDITION)
              </label>
              <input
                className="account-input"
                style={{ width: '100%' }}
                placeholder="e.g. Open when you miss home, Open on my birthday..."
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              />
            </div>

            {/* Recipient & Unlock Date */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                  RECIPIENT
                </label>
                <input
                  className="account-input"
                  style={{ width: '100%' }}
                  placeholder="Myself, A friend..."
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                  UNLOCK DATE (OPTIONAL)
                </label>
                <input
                  type="date"
                  className="account-input"
                  style={{ width: '100%' }}
                  value={unlockDate}
                  onChange={(e) => setUnlockDate(e.target.value)}
                />
              </div>
            </div>

            {/* Wax Seal Color Picker */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '6px' }}>
                WAX SEAL COLOR
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {SEAL_COLORS.map((sc) => (
                  <button
                    key={sc.hex}
                    onClick={() => setSealColor(sc.hex)}
                    style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: sc.hex, border: sealColor === sc.hex ? '3px solid #2f2a24' : '1px solid rgba(0,0,0,0.2)',
                      cursor: 'pointer'
                    }}
                    title={sc.name}
                  />
                ))}
              </div>
            </div>

            {/* Letter Body */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                THE LETTER
              </label>
              <textarea
                style={{
                  width: '100%', height: '160px', padding: '14px',
                  background: '#fffaf0', border: '1px solid var(--border)',
                  borderRadius: '3px', fontFamily: 'var(--font-serif)', fontSize: '16px', lineHeight: '1.7'
                }}
                placeholder="Write what they will need to hear when this moment arrives…"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            {/* Postscript */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                P.S. (OPTIONAL)
              </label>
              <input
                className="account-input"
                style={{ width: '100%' }}
                placeholder="e.g. put the kettle on before reading..."
                value={ps}
                onChange={(e) => setPs(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn-outline" onClick={() => setCreateModal(false)}>CANCEL</button>
              <button className="btn-solid" style={{ background: 'var(--red)' }} onClick={handleSealLetter}>
                SEAL WITH WAX
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
