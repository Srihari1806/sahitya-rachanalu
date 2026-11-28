import React, { useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dialogueSeeds, dialogueEmoFilters, dialogueEmoPicks } from '../data/content.js';

export default function DialogueRoom() {
  const { state, update, flashMsg } = useHouse();
  const { dialogues, dialogueEmo, dlgText, dlgFrom, dlgEmo, savedMsg } = state;
  const [textVal, setTextVal] = useState('');
  const [fromVal, setFromVal] = useState('');

  const cards = dialogueSeeds.concat(dialogues).filter((d) => dialogueEmo === 'all' || d.e === dialogueEmo);

  function addDialogue() {
    const t = (textVal || '').trim();
    if (!t) {
      update({ savedMsg: 'write the line first ~' });
      flashMsg();
      return;
    }
    const entry = { q: t.slice(0, 200), m: (fromVal || '').trim() || 'overheard somewhere', e: dlgEmo };
    update((s) => ({ dialogues: [...s.dialogues, entry].slice(-30), dlgText: '', dlgFrom: '', savedMsg: 'kept in the fictionary ✓' }));
    setTextVal('');
    setFromVal('');
    flashMsg();
  }

  return (
    <div className="room-page dialogue-page" data-screen-label="Dialogue Room">
      <div style={{ maxWidth: 940, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 18</div>
        <h2 className="room-title">🎭 The Dialogue Room</h2>
        <div className="room-telugu">డైలాగ్ గది</div>
        <p className="room-desc">The fictionary — lines that refused to leave. Search them by feeling.</p>

        <div className="dlg-chips-row">
          {dialogueEmoFilters.map((label) => (
            <button key={label} className={'dlg-chip' + (dialogueEmo === label ? ' active' : '')} onClick={() => update({ dialogueEmo: label })}>{label}</button>
          ))}
        </div>

        <div className="dlg-grid">
          {cards.map((dq, i) => (
            <div className="dlg-card" key={i}>
              <div className="dlg-card-emoji">{dq.e}</div>
              <div className="dlg-card-quote">"{dq.q}"</div>
              <div className="dlg-card-meta">— {dq.m}</div>
            </div>
          ))}
        </div>

        <div className="dlg-form">
          <div className="dlg-form-title">add a line to the fictionary</div>
          <input
            className="dlg-input"
            placeholder="the dialogue…"
            spellCheck={false}
            value={textVal}
            onChange={(e) => setTextVal(e.target.value)}
          />
          <input
            className="dlg-input-sub"
            placeholder="from which film / whose mouth…"
            spellCheck={false}
            value={fromVal}
            onChange={(e) => setFromVal(e.target.value)}
          />
          <div className="dlg-feels-row">
            <span className="dlg-feels-label">FEELS LIKE</span>
            {dialogueEmoPicks.map((label) => (
              <button key={label} className={'dlg-emo-chip' + (dlgEmo === label ? ' active' : '')} onClick={() => update({ dlgEmo: label })}>{label}</button>
            ))}
          </div>
          <div className="dlg-submit-row">
            <button className="dlg-keep-btn" onClick={addDialogue}>KEEP THE LINE</button>
            <span className="saved-msg">{savedMsg}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
