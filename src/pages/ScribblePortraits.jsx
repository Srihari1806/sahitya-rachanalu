import React from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { scribbleOptions } from '../data/content.js';

const HAIR_COLOR = '#3a2a1e';
const abs = { position: 'absolute' };
const hidden = { display: 'none' };

const hairSets = [
  { main: { left: '20px', top: '48px', width: '200px', height: '190px', borderRadius: '100px 100px 60px 60px' }, extra: null },
  { main: { left: '28px', top: '52px', width: '184px', height: '100px', borderRadius: '92px 92px 0 0' }, extra: { left: '96px', top: '20px', width: '48px', height: '48px', borderRadius: '50%' } },
  { main: { left: '12px', top: '40px', width: '216px', height: '130px', borderRadius: '50%' }, extra: null },
  { main: null, extra: null }
];
const eyeSets = [
  [{ left: '82px', top: '132px', width: '13px', height: '13px', borderRadius: '50%', background: '#2f2a24' }, { left: '145px' }],
  [{ left: '78px', top: '138px', width: '20px', height: '3px', background: '#2f2a24', borderRadius: '2px' }, { left: '142px' }],
  [{ left: '79px', top: '129px', width: '11px', height: '11px', borderRadius: '50%', border: '3px solid #2f2a24', background: '#fff' }, { left: '142px' }]
];
const mouthSets = [
  { left: '98px', top: '176px', width: '44px', height: '20px', borderBottom: '3px solid #2f2a24', borderRadius: '0 0 44px 44px' },
  { left: '105px', top: '190px', width: '30px', height: '3px', background: '#2f2a24' },
  { left: '112px', top: '180px', width: '15px', height: '15px', borderRadius: '50%', border: '3px solid #2f2a24' }
];
const extraSets = [
  [{ left: '116px', top: '106px', width: '9px', height: '9px', borderRadius: '50%', background: '#9c3d2e' }, null],
  [{ left: '60px', top: '162px', width: '24px', height: '13px', borderRadius: '50%', background: 'rgba(215,115,105,.5)' }, { left: '156px', top: '162px', width: '24px', height: '13px', borderRadius: '50%', background: 'rgba(215,115,105,.5)' }],
  [null, null]
];

function mk(o) { return o ? { ...abs, background: HAIR_COLOR, zIndex: 0, ...o } : hidden; }
function mkx(o) { return o ? { ...abs, zIndex: 3, ...o } : hidden; }

export default function ScribblePortraits() {
  const { state, update } = useHouse();
  const s = state.scribble;

  const faceStyle = { ...abs, left: '35px', top: '70px', width: '170px', height: '170px', borderRadius: '50%', background: scribbleOptions.skin.colors[s.skin], border: '2px solid rgba(60,40,25,.3)', zIndex: 1 };
  const h = hairSets[s.hair];
  const e = eyeSets[s.eyes];
  const eyeL = { ...abs, zIndex: 2, ...e[0] };
  const eyeR = { ...eyeL, ...e[1] };
  const mouthStyle = { ...abs, zIndex: 2, ...mouthSets[s.mouth] };
  const ex = extraSets[s.extra];

  function cycle(cat, d) {
    update((st) => ({
      scribble: { ...st.scribble, [cat]: (st.scribble[cat] + d + scribbleOptions[cat].names.length) % scribbleOptions[cat].names.length }
    }));
  }

  function shuffle() {
    const r = () => Math.floor(Math.random() * 4);
    update({ scribble: { skin: r(), hair: r(), eyes: r() % 3, mouth: r() % 3, extra: r() % 3 } });
  }

  return (
    <div className="room-page" data-screen-label="Scribble Portraits">
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 07</div>
        <h2 className="room-title">Scribble Portraits</h2>
        <div className="room-telugu">గీతల బొమ్మలు</div>
        <p className="room-desc">Mix and match the parts until the doodle looks like you.</p>

        <div className="scribble-row">
          <div className="scribble-preview-card">
            <div className="scribble-canvas">
              <div style={mk(h.extra)} />
              <div style={mk(h.main)} />
              <div style={faceStyle} />
              <div style={eyeL} />
              <div style={eyeR} />
              <div style={mouthStyle} />
              <div style={mkx(ex[0])} />
              <div style={mkx(ex[1])} />
            </div>
            <div className="scribble-caption">that's me, probably</div>
          </div>

          <div className="scribble-controls">
            {Object.keys(scribbleOptions).map((cat) => (
              <div className="scribble-control-row" key={cat}>
                <span className="scribble-control-label">{scribbleOptions[cat].label}</span>
                <div className="scribble-stepper">
                  <button className="stepper-btn" onClick={() => cycle(cat, -1)}>‹</button>
                  <span className="stepper-value">{scribbleOptions[cat].names[s[cat]]}</span>
                  <button className="stepper-btn" onClick={() => cycle(cat, 1)}>›</button>
                </div>
              </div>
            ))}
            <button className="btn-solid" style={{ width: '100%', marginTop: 24, padding: 13 }} onClick={shuffle}>SURPRISE ME</button>
            <p className="scribble-note">hand-drawn part packs are coming — these doodle shapes hold their place.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
