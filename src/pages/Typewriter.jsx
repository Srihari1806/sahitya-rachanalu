import React, { useRef, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { typewriterLines } from '../data/content.js';

const KEY_ROWS = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Typewriter() {
  const { state, update, addToShelf } = useHouse();
  const { userText, typed, doneLines, lineIdx, profile } = state;
  const [pressed, setPressed] = useState('');
  const [locationHint, setLocationHint] = useState('Hyderabad');
  const [rateLimitTime, setRateLimitTime] = useState(0);
  const [submitMsg, setSubmitMsg] = useState('');
  const taRef = useRef(null);
  const flashTimer = useRef(null);

  function flash(ch) {
    setPressed((ch || '').toUpperCase());
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setPressed(''), 150);
  }

  function typeChar(ch) {
    if (taRef.current) {
      taRef.current.value += ch;
      taRef.current.focus();
      update({ userText: taRef.current.value });
    } else {
      update((s) => ({ userText: s.userText + ch }));
    }
    flash(ch);
  }

  function handleContributeLine() {
    const raw = (userText || '').trim();
    if (!raw) {
      setSubmitMsg('type a sentence first ~');
      return;
    }

    // Rate limiting check
    if (rateLimitTime > Date.now()) {
      setSubmitMsg('the ribbon needs a moment to catch its breath…');
      return;
    }

    // Sanitize string (strip HTML brackets)
    const sanitized = raw.replace(/[<>]/g, '').slice(0, 180);
    const author = profile?.display_name || profile?.name || 'anonymous';
    const byLine = `— ${author}, ${locationHint.trim() || 'Courtyard'}`;

    const newLine = { t: sanitized, by: byLine };

    // Append to shared page
    update((s) => ({
      doneLines: [...s.doneLines, newLine].slice(-10),
      userText: ''
    }));

    setRateLimitTime(Date.now() + 5000); // 5 second rate limit
    setSubmitMsg('Your sentence has been inked onto the communal sheet ✓');
    setTimeout(() => setSubmitMsg(''), 3000);
  }

  const currentLine = typewriterLines[lineIdx % typewriterLines.length];
  const currentBy = currentLine.by.replace('— ', '');

  return (
    <div className="room-page type-page" data-screen-label="Communal Typewriter">
      <div className="type-head">
        <div className="room-eyebrow">ROOM 01 · WRITERS' ROOM</div>
        <h2 className="room-title" style={{ fontFamily: 'var(--font-mono)', fontWeight: 400 }}>
          THE COMMUNAL TYPEWRITER
        </h2>
        <p className="room-desc" style={{ marginBottom: 8 }}>
          Sit down and type — English or తెలుగు. One shared sheet of paper for every wanderer in this house.
        </p>
        <div className="room-telugu">ఒక్క వాక్యం చాలు · మన పేజీ</div>
      </div>

      <div className="type-body" onClick={() => taRef.current?.focus()}>

        {/* Paper Toolbar */}
        <div className="paper-toolbar">
          <span>YOUR LINE IN PROGRESS</span>
          <span>INK RIBBON: ● ACTIVE</span>
        </div>

        {/* Paper Textarea */}
        <div className="paper-wrap">
          <div className="paper-card">
            <div className="paper-text">
              {userText}
              <span className="caret" />
            </div>
            {userText.length === 0 && (
              <div className="type-hint">click here and start typing… తెలుగు లేదా english</div>
            )}
          </div>
          <textarea
            ref={taRef}
            className="paper-textarea"
            spellCheck={false}
            value={userText}
            onChange={(e) => {
              const v = e.target.value;
              flash(v.slice(-1));
              update({ userText: v });
            }}
          />
        </div>

        {/* Typewriter Machine Keys */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 780, margin: '-26px auto 0' }}>
          <div className="tw-top">
            <div className="tw-top-knob" style={{ left: -14 }} />
            <div className="tw-top-knob" style={{ right: -14 }} />
            <div className="tw-top-tab" />
          </div>
          <div className="tw-keys">
            <div className="tw-keys-label">SAHITYA No.7 · HYDERABAD 1939</div>
            {KEY_ROWS.map((row, ri) => (
              <div className="tw-row" key={ri}>
                {row.split('').map((ch) => (
                  <button
                    key={ch}
                    className={'tw-key' + (pressed === ch ? ' pressed' : '')}
                    onClick={() => typeChar(/[A-Z]/.test(ch) ? ch.toLowerCase() : ch)}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            ))}
            <div className="tw-space-row">
              <button
                className={'tw-space' + (pressed === ' ' ? ' pressed' : '')}
                onClick={() => typeChar(' ')}
              />
            </div>
          </div>
        </div>

        <p className="tw-hint">the keys really type — or use your physical keyboard, తెలుగులో కూడా.</p>

        {/* Actions Row */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '14px', alignItems: 'center',
          flexWrap: 'wrap', margin: '20px auto', maxWidth: '640px'
        }}>
          <input
            style={{
              padding: '8px 12px', background: '#fffaf0', border: '1px solid var(--border)',
              borderRadius: '3px', fontSize: '12px', fontFamily: 'var(--font-mono)', width: '160px'
            }}
            placeholder="City (e.g. Hyderabad)..."
            value={locationHint}
            onChange={(e) => setLocationHint(e.target.value)}
          />

          <button className="btn-solid" onClick={handleContributeLine}>
            INK LINE TO SHARED PAGE 📜
          </button>
          <button className="btn-outline" onClick={() => addToShelf('Typewriter', userText)}>
            SAVE TO MY SHELF
          </button>
        </div>

        {submitMsg && (
          <div style={{ textAlign: 'center', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '14px' }}>
            {submitMsg}
          </div>
        )}

        {/* Shared Communal Page Output */}
        <div className="shared-page-head" style={{ marginTop: '40px' }}>
          <div className="room-eyebrow">THE SHARED COMMUNAL PAGE</div>
          <div className="room-telugu" style={{ marginTop: 4 }}>మనందరి పేజీ</div>
        </div>

        <div className="shared-page">
          <div className="shared-page-rule" />
          {doneLines.map((line, i) => (
            <div className="shared-line" key={i}>
              <div className="shared-line-text">{line.t}</div>
              <div className="shared-line-by">{line.by}</div>
            </div>
          ))}
          <div className="shared-current">
            {typed}
            <span className="caret" />
          </div>
        </div>

        <div className="tw-bottom-roller">
          <div className="tw-bottom-knob" style={{ left: -14 }} />
          <div className="tw-bottom-knob" style={{ right: -14 }} />
        </div>

        <div className="tw-typing-indicator">
          <span className="tw-live-dot" />
          {currentBy} is at the keys…
        </div>

      </div>
    </div>
  );
}
