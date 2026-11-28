import React, { useRef } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import WritingDesk from '../components/WritingDesk.jsx';
import { emojiAvatarDataUrl, photoToAvatarDataUrl } from '../lib/avatar.js';

export default function MidnightCafe() {
  const { state, update, addToShelf, flashMsg } = useHouse();
  const msgRef = useRef(null);
  const { profile, cafePosts } = state;
  const myAvatarUrl = (profile && profile.avatar) || emojiAvatarDataUrl('🙂');

  async function onAvatarFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    try {
      const avatar = await photoToAvatarDataUrl(f);
      update((s) => ({ profile: { ...(s.profile || { name: 'Writer' }), avatar }, savedMsg: 'your emoji face is ready ✓' }));
      flashMsg();
    } catch {
      /* unreadable image — leave the avatar as-is */
    }
  }

  function sendCafe() {
    const t = (msgRef.current?.value || '').trim();
    if (!t) return;
    const p = state.profile;
    const post = {
      av: (p && p.avatar) || emojiAvatarDataUrl('🙂'),
      name: p ? p.name : 'anonymous',
      text: t.slice(0, 300),
      when: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    update((s) => ({ cafePosts: [post, ...s.cafePosts].slice(0, 25) }));
    if (msgRef.current) msgRef.current.value = '';
  }

  return (
    <div className="room-page cafe-page dark-room" data-screen-label="Midnight Cafe">
      <div style={{ maxWidth: 940, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 09</div>
        <h2 className="room-title">The Midnight Café</h2>
        <div className="room-telugu">అర్ధరాత్రి కేఫ్</div>
        <p className="room-desc">Where unfinished stories live. It is always 2 a.m. here.</p>

        <div className="cafe-row">
          <div className="cafe-window-col">
            <div className="cafe-window">
              <div className="cafe-rain" />
              <div className="cafe-moon" />
              <div className="cafe-citybar" />
              <div className="cafe-city-light" style={{ bottom: 38, left: 24, opacity: .8 }} />
              <div className="cafe-city-light" style={{ bottom: 30, left: 60, opacity: .5 }} />
              <div className="cafe-city-light" style={{ bottom: 42, right: 48, opacity: .65 }} />
            </div>
            <div className="cafe-audio-note">
              <div className="cafe-audio-dot" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 1, color: '#b9b1cf' }}>lo-fi + rain · audio coming</span>
            </div>
          </div>
          <div className="cafe-write-col">
            <div className="cafe-write-label">tonight's page — anonymous, always</div>
            <WritingDesk
              value={state.cafeText}
              onChange={(v) => update({ cafeText: v })}
              placeholder="no one here knows your name. write the unfinished thing…"
              buttonLabel="SAVE DRAFT TO MY SHELF"
              buttonClassName="pill-outline-gold"
              onSubmit={() => addToShelf('Midnight Café', state.cafeText)}
              savedMsg={state.savedMsg}
              textareaStyle={{ background: '#f4ecd8', border: '1px solid #3b3560', boxShadow: '0 14px 30px rgba(0,0,0,.4)' }}
            />
            <p className="cafe-footnote">your draft also stays on this table between visits.</p>
          </div>
        </div>

        <div className="cafe-wall">
          <div className="cafe-wall-title">the café wall ☕ — anonymous, no likes, just talk</div>
          <div className="cafe-avatar-row">
            <div className="cafe-avatar-img" style={{ backgroundImage: `url(${myAvatarUrl})` }} role="img" aria-label="your emoji" />
            <div style={{ flex: 1, minWidth: 160 }}>
              <div className="cafe-avatar-label">YOUR TEXTING EMOJI</div>
              <div className="cafe-avatar-sub">upload a photo — it becomes your little emoji face</div>
            </div>
            <label className="cafe-avatar-btn">
              📷 MAKE MY EMOJI
              <input type="file" accept="image/*" onChange={onAvatarFile} style={{ display: 'none' }} />
            </label>
          </div>
          <div className="cafe-msg-row">
            <input ref={msgRef} className="cafe-msg-input" placeholder="say it to the rain…" spellCheck={false} />
            <button className="cafe-post-btn" onClick={sendCafe}>POST ☕</button>
          </div>
          {cafePosts.map((cp, i) => (
            <div className="cafe-post" key={i}>
              <div className="cafe-post-avatar" style={{ backgroundImage: `url(${cp.av})` }} role="img" />
              <div style={{ minWidth: 0 }}>
                <div className="cafe-post-meta"><span>{cp.name}</span><span>{cp.when}</span></div>
                <div className="cafe-post-text">{cp.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
