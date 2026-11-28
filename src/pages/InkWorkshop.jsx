import React, { useEffect, useRef } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { inkColors } from '../data/content.js';

export default function InkWorkshop() {
  const { state, update } = useHouse();
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef([0, 0]);
  const inkColor = state.inkColor;
  const colorRef = useRef(inkColor);
  colorRef.current = inkColor;

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctxRef.current = ctx;
  }, []);

  function pt(e) {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) * e.currentTarget.width / r.width, (e.clientY - r.top) * e.currentTarget.height / r.height];
  }

  function down(e) {
    drawingRef.current = true;
    lastPtRef.current = pt(e);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
  }

  function move(e) {
    if (!drawingRef.current || !ctxRef.current) return;
    const p = pt(e);
    const ctx = ctxRef.current;
    ctx.strokeStyle = colorRef.current;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current[0], lastPtRef.current[1]);
    ctx.lineTo(p[0], p[1]);
    ctx.stroke();
    lastPtRef.current = p;
  }

  function up() {
    drawingRef.current = false;
  }

  function clearInk() {
    const cv = canvasRef.current;
    if (ctxRef.current && cv) ctxRef.current.clearRect(0, 0, cv.width, cv.height);
  }

  return (
    <div className="room-page ink-page" data-screen-label="Ink Workshop">
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="room-eyebrow">ROOM 17</div>
          <h2 className="room-title">The Ink Workshop</h2>
          <div className="room-telugu">సిరా వర్క్‌షాప్</div>
          <p className="room-desc">An artist's desk with real ink. Go on, make a mark.</p>
        </div>

        <div className="ink-desk">
          <canvas
            ref={canvasRef}
            width={760}
            height={420}
            className="ink-canvas"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
          />
          <div className="ink-toolbar">
            <div className="ink-toolbar-left">
              <span className="ink-toolbar-label">INKS</span>
              {inkColors.map((c) => (
                <button
                  key={c}
                  className="ink-dot"
                  style={{ background: c, boxShadow: inkColor === c ? '0 0 0 3px #f0e3c8' : '0 2px 5px rgba(0,0,0,.3)' }}
                  onClick={() => update({ inkColor: c })}
                />
              ))}
            </div>
            <div className="ink-toolbar-right">
              <div className="ink-badge" style={{ background: '#9c3d2e', transform: 'rotate(-8deg)' }}>SR</div>
              <div className="ink-badge" style={{ background: '#3f6b52', fontFamily: 'var(--font-telugu)', fontSize: 13, transform: 'rotate(6deg)' }}>పోస్ట్</div>
              <button className="ink-clear-btn" onClick={clearInk}>FRESH PAGE</button>
            </div>
          </div>
        </div>
        <p className="ink-footnote">handwritten fonts, stamps &amp; paper textures join the desk soon.</p>
      </div>
    </div>
  );
}
