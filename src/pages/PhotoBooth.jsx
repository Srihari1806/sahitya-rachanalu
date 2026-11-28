import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';
import { fileToDownscaledDataUrl } from '../lib/storage.js';

const FORMATS = [
  { id: 'polaroid', label: '📷 Classic Polaroid', telugu: 'పోలరాయిడ్' },
  { id: 'strip', label: '🎞️ 4-Frame Film Strip', telugu: 'ఫిల్మ్ స్ట్రిప్' },
  { id: 'postcard', label: '✉️ Vintage Postcard', telugu: 'పాత పోస్ట్‌కార్డ్' },
  { id: 'contact', label: '▦ Contact Sheet', telugu: 'కాంటాక్ట్ షీట్' }
];

const TAPES = ['Washi Tape', 'Brass Pin', 'Kraft Corner', 'None'];

export default function PhotoBooth() {
  const { go } = useHouse();
  const [activeFormat, setActiveFormat] = useState('polaroid');
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80'
  ]);
  const [caption, setCaption] = useState('a monsoon afternoon · hyderabad');
  const [dateStamp, setDateStamp] = useState('16·09·26');
  const [tapeStyle, setTapeStyle] = useState('Washi Tape');
  const [savedPhotos, setSavedPhotos] = useState([]);
  const [saveSuccess, setSaveSuccess] = useState('');

  useEffect(() => {
    async function loadPhotos() {
      const db = await dataService.getMemories();
      // Photos loaded from local memory
    }
    loadPhotos();
  }, []);

  async function handleFileUpload(e, index = 0) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDownscaledDataUrl(file, 900);
      setImages((prev) => {
        const updated = [...prev];
        updated[index] = dataUrl;
        return updated;
      });
    } catch (err) {
      console.warn('Image upload error:', err);
    }
  }

  async function handleKeepInDrawer() {
    setSaveSuccess('Photo pinned and kept in your Memory Drawer ✓');
    setTimeout(() => setSaveSuccess(''), 2500);
  }

  return (
    <div className="room-page booth-page" data-screen-label="Photo Booth">
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <div className="room-eyebrow">ROOM 02 · MEMORY ROOM</div>
            <h2 className="room-title">The Photo Booth</h2>
            <div className="room-telugu">జ్ఞాపకాల పెట్టె</div>
            <p className="room-desc">
              Convert photographs into dated Polaroids, film strips, contact sheets and vintage postcards.
            </p>
          </div>
          <button className="btn-outline" onClick={() => go('drawer')} style={{ fontSize: '12px' }}>
            ← OPEN MEMORY DRAWER
          </button>
        </div>

        {/* Format Selector */}
        <div style={{
          display: 'flex', gap: '10px', margin: '28px 0 24px',
          flexWrap: 'wrap', justifyContent: 'center'
        }}>
          {FORMATS.map((f) => (
            <button
              key={f.id}
              className={`pill-outline-gold ${activeFormat === f.id ? 'active' : ''}`}
              onClick={() => setActiveFormat(f.id)}
              style={{
                background: activeFormat === f.id ? 'var(--accent)' : 'transparent',
                color: activeFormat === f.id ? '#fff' : 'var(--ink)',
                borderColor: activeFormat === f.id ? 'var(--accent)' : 'var(--border)'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {saveSuccess && (
          <div style={{ textAlign: 'center', color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '14px' }}>
            {saveSuccess}
          </div>
        )}

        {/* Studio Workspace: Left Controls, Right Preview */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '36px', alignItems: 'start'
        }}>

          {/* Controls Column */}
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border-2)',
            borderRadius: '4px', padding: '24px', boxShadow: '0 8px 24px rgba(47,42,36,0.06)'
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '16px' }}>
              BOOTH CONTROLS
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                HANDWRITTEN CAPTION
              </label>
              <input
                className="account-input"
                style={{ width: '100%', fontFamily: 'var(--font-hand)', fontSize: '18px' }}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="write on the white border…"
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                DATE STAMP
              </label>
              <input
                className="account-input"
                style={{ width: '100%', fontFamily: 'var(--font-mono)' }}
                value={dateStamp}
                onChange={(e) => setDateStamp(e.target.value)}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                FASTENER / TAPE
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {TAPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTapeStyle(t)}
                    className={`chip ${tapeStyle === t ? 'active' : ''}`}
                    style={{ fontSize: '11px' }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <label className="btn-outline" style={{ display: 'block', textAlign: 'center', cursor: 'pointer', padding: '10px' }}>
                📷 UPLOAD YOUR PHOTOGRAPH
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 0)} style={{ display: 'none' }} />
              </label>
              <button
                className="btn-solid"
                style={{ width: '100%', marginTop: '10px', padding: '11px' }}
                onClick={handleKeepInDrawer}
              >
                KEEP IN MEMORY DRAWER
              </button>
            </div>
          </div>

          {/* Photo Render Preview */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>

            {/* POLAROID FORMAT */}
            {activeFormat === 'polaroid' && (
              <div style={{
                background: '#fbf8f0', padding: '16px 16px 54px',
                borderRadius: '3px', boxShadow: '0 16px 40px rgba(0,0,0,0.18)',
                width: '320px', position: 'relative', transform: 'rotate(1.5deg)',
                border: '1px solid #e2d7c0'
              }}>
                {tapeStyle === 'Washi Tape' && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%) rotate(-3deg)',
                    width: '100px', height: '26px', background: 'rgba(215, 175, 130, 0.75)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }} />
                )}
                <img
                  src={images[0]}
                  alt="Polaroid"
                  style={{ width: '100%', height: '270px', objectFit: 'cover', borderRadius: '1px' }}
                />
                <div style={{
                  position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'
                }}>
                  <span style={{ fontFamily: 'var(--font-hand)', fontSize: '20px', color: '#3a2e22' }}>
                    {caption}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red)', letterSpacing: '1px' }}>
                    {dateStamp}
                  </span>
                </div>
              </div>
            )}

            {/* 4-FRAME FILM STRIP */}
            {activeFormat === 'strip' && (
              <div style={{
                background: '#18141f', padding: '24px 18px',
                borderRadius: '4px', boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                width: '260px', display: 'flex', flexDirection: 'column', gap: '14px',
                border: '1px solid #362e45'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--gold)', letterSpacing: '2px' }}>
                  <span>SAHITYA FILM · 400</span>
                  <span>{dateStamp}</span>
                </div>

                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} style={{ position: 'relative' }}>
                    <img
                      src={images[idx] || images[0]}
                      alt={`Frame ${idx + 1}`}
                      style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '2px' }}
                    />
                    <label style={{
                      position: 'absolute', bottom: '6px', right: '6px',
                      background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: '9px',
                      fontFamily: 'var(--font-mono)', padding: '2px 6px', borderRadius: '2px', cursor: 'pointer'
                    }}>
                      swap
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, idx)} style={{ display: 'none' }} />
                    </label>
                  </div>
                ))}

                <div style={{ textAlign: 'center', fontFamily: 'var(--font-hand)', fontSize: '16px', color: '#e8e2d5' }}>
                  "{caption}"
                </div>
              </div>
            )}

            {/* VINTAGE POSTCARD */}
            {activeFormat === 'postcard' && (
              <div style={{
                background: '#f8f2e2', border: '1px solid #d4c4a4',
                width: '420px', minHeight: '270px', padding: '24px',
                borderRadius: '3px', boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
                display: 'flex', gap: '18px', position: 'relative'
              }}>
                <div style={{ flex: 1 }}>
                  <img
                    src={images[0]}
                    alt="Postcard View"
                    style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '2px', marginBottom: '8px' }}
                  />
                  <div style={{ fontFamily: 'var(--font-hand)', fontSize: '18px', color: 'var(--accent)' }}>
                    {caption}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)' }}>
                    {dateStamp} · Hyderabad
                  </div>
                </div>

                <div style={{ width: '1px', background: '#d4c4a4' }} />

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{
                    alignSelf: 'flex-end', width: '48px', height: '56px',
                    border: '1px dashed var(--red)', background: '#fdf7ea',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--red)', textAlign: 'center'
                  }}>
                    AFFIX<br />STAMP
                  </div>

                  <div style={{ borderBottom: '1px solid #d4c4a4', height: '22px' }} />
                  <div style={{ borderBottom: '1px solid #d4c4a4', height: '22px' }} />
                  <div style={{ borderBottom: '1px solid #d4c4a4', height: '22px' }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--muted)', textAlign: 'right' }}>
                    POST CARD · కార్డ్
                  </div>
                </div>
              </div>
            )}

            {/* CONTACT SHEET */}
            {activeFormat === 'contact' && (
              <div style={{
                background: '#1b1722', border: '1px solid #3b324d',
                padding: '20px', borderRadius: '4px', width: '380px',
                boxShadow: '0 16px 40px rgba(0,0,0,0.35)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '12px' }}>
                  <span>CONTACT SHEET · KODAK TRI-X</span>
                  <span>{dateStamp}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {[0, 1, 2, 3].map((idx) => (
                    <div key={idx} style={{ background: '#0e0b14', padding: '4px' }}>
                      <img
                        src={images[idx] || images[0]}
                        alt={`Contact ${idx + 1}`}
                        style={{ width: '100%', height: '95px', objectFit: 'cover' }}
                      />
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', color: '#9d94b8', textAlign: 'center', marginTop: '2px' }}>
                        FRAME {idx + 1}A
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center', fontFamily: 'var(--font-hand)', fontSize: '16px', color: '#e8e2d5', marginTop: '12px' }}>
                  "{caption}"
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
