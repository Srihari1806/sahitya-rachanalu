import React, { useRef } from 'react';
import { useHouse } from '../context/HouseContext.jsx';

export default function UnwrittenRoom() {
  const { state, update, addToShelf } = useHouse();
  const inputRef = useRef(null);

  function keepSecret() {
    const line = state.secretLine;
    addToShelf('The Unwritten Room', line);
    if ((line || '').trim()) {
      update({ secretLine: '' });
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="secret-page" data-screen-label="The Unwritten Room">
      <div className="secret-inner">
        <div className="secret-candle-wrap">
          <div className="secret-flame" />
          <div className="secret-candle" />
          <div className="secret-candle-base" />
        </div>
        <div className="secret-eyebrow">ROOM 18 · FOUND ONLY BY THOSE WHO WANDER</div>
        <h2 className="secret-title">The Unwritten Room</h2>
        <div className="secret-telugu">అలిఖిత గది</div>
        <p className="secret-body">
          Every mansion keeps one room empty — for the story that hasn't been written yet.
          This one is yours. Leave only a first line, and come back for the rest of it someday.
        </p>
        <input
          ref={inputRef}
          className="secret-input"
          placeholder="the first line of the unwritten story…"
          spellCheck={false}
          value={state.secretLine}
          onChange={(e) => update({ secretLine: e.target.value })}
        />
        <div style={{ marginTop: 22 }}>
          <button className="pill-outline-gold" onClick={keepSecret}>KEEP IT HERE</button>
          <div className="saved-msg" style={{ marginTop: 12 }}>{state.savedMsg}</div>
        </div>
        <p className="secret-found">you found the hidden staircase. keep it secret.</p>
      </div>
    </div>
  );
}
