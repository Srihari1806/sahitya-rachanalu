import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const PRESET_DURATIONS = [
  { label: 'in one month', days: 30 },
  { label: 'in one year', days: 365 },
  { label: 'in five years', days: 1825 },
  { label: 'on next New Year', days: 106 }
];

function calculateTimeRemaining(targetIso) {
  const total = Date.parse(targetIso) - Date.now();
  if (total <= 0) return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isUnlocked: true };

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return { total, days, hours, minutes, seconds, isUnlocked: false };
}

export default function TimeCapsule() {
  const { state, go } = useHouse();
  const [capsules, setCapsules] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(PRESET_DURATIONS[1]);
  const [customDate, setCustomDate] = useState('');
  const [openedCapsule, setOpenedCapsule] = useState(null);
  const [tick, setTick] = useState(0);
  const [sealedSuccess, setSealedSuccess] = useState('');

  useEffect(() => {
    async function loadCapsules() {
      const db = await dataService.getMemories();
      // Default sample capsule
      setCapsules([
        {
          id: 'cap-sample-1',
          title: 'Letter to myself in one year',
          content: 'I hope the tea stall still gives three biscuits for ten rupees, and that we still read poems before going to sleep.',
          unlock_at: new Date(Date.now() + 86400000 * 320).toISOString(),
          sealed_at: new Date(Date.now() - 86400000 * 45).toISOString(),
          is_sealed: true
        },
        {
          id: 'cap-sample-2',
          title: 'Words for a rainy morning',
          content: 'The courtyard smells of wet earth. You were happy on this day; remember that.',
          unlock_at: new Date(Date.now() - 86400000 * 2).toISOString(), // Unlocked!
          sealed_at: new Date(Date.now() - 86400000 * 367).toISOString(),
          is_sealed: false
        }
      ]);
    }
    loadCapsules();
  }, []);

  // Update countdown clock every second
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  async function handleSealCapsule() {
    if (!content.trim()) return;

    let unlockIso = '';
    if (customDate) {
      unlockIso = new Date(customDate).toISOString();
    } else {
      unlockIso = new Date(Date.now() + 86400000 * selectedDuration.days).toISOString();
    }

    const newCapsule = {
      id: `cap-${Date.now()}`,
      title: title.trim() || 'Sealed Keepsake',
      content: content.trim(),
      unlock_at: unlockIso,
      sealed_at: new Date().toISOString(),
      is_sealed: true
    };

    setCapsules((prev) => [newCapsule, ...prev]);
    setContent('');
    setTitle('');
    setSealedSuccess(`Capsule sealed in wax until ${new Date(unlockIso).toLocaleDateString()} ✓`);
    setTimeout(() => setSealedSuccess(''), 3000);
  }

  return (
    <div className="room-page capsule-page" data-screen-label="Time Capsule">
      <div style={{ maxWidth: 940, margin: '0 auto' }}>

        {/* Room Header */}
        <div className="room-eyebrow">ROOM 10 · MEMORY ROOM</div>
        <h2 className="room-title">The Time Capsule</h2>
        <div className="room-telugu">కాలపేటిక</div>
        <p className="room-desc">
          Write something today. Seal it in wax until a chosen future date. The lock is enforced.
        </p>

        {sealedSuccess && (
          <div style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '12px', textAlign: 'center', margin: '14px 0' }}>
            {sealedSuccess}
          </div>
        )}

        {/* Capsule Composer Card */}
        <div className="writing-card" style={{ marginTop: '28px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '8px' }}>
            WHAT DO YOU WANT TO LEAVE FOR TOMORROW?
          </div>

          <input
            className="account-input"
            style={{ width: '100%', fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}
            placeholder="Capsule title (e.g. For my 30th birthday, When I finish college)..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="writing-textarea"
            style={{ height: '140px' }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="dear future me…"
            spellCheck={false}
          />

          {/* Duration Chips */}
          <div className="capsule-chips-row" style={{ marginTop: '16px' }}>
            <span className="capsule-chips-label">SEAL UNTIL:</span>
            {PRESET_DURATIONS.map((dur) => (
              <button
                key={dur.label}
                className={`chip ${selectedDuration.label === dur.label && !customDate ? 'active' : ''}`}
                onClick={() => { setSelectedDuration(dur); setCustomDate(''); }}
              >
                {dur.label}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)' }}>OR CHOOSE DATE:</span>
            <input
              type="date"
              style={{
                padding: '6px 10px', background: '#fffaf0', border: '1px solid var(--border)',
                borderRadius: '3px', fontSize: '12px'
              }}
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
            />
          </div>

          <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn-solid" onClick={handleSealCapsule} style={{ background: 'var(--red)' }}>
              🔒 SEAL THE TIME CAPSULE
            </button>
          </div>
        </div>

        {/* Sealed & Waiting List */}
        <div style={{ marginTop: '48px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '2px',
            color: 'var(--accent)', marginBottom: '20px'
          }}>
            SEALED IN THIS HOUSE ({capsules.length})
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {capsules.map((cap) => {
              const countdown = calculateTimeRemaining(cap.unlock_at);

              return (
                <div
                  key={cap.id}
                  style={{
                    background: 'var(--paper-cream)', border: '1px solid var(--border-2)',
                    borderRadius: '4px', padding: '20px',
                    boxShadow: '0 6px 20px rgba(47,42,36,0.08)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ fontSize: '24px' }}>{countdown.isUnlocked ? '🔓' : '⏳'}</div>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '9px', padding: '2px 6px',
                      borderRadius: '2px',
                      background: countdown.isUnlocked ? '#d4edda' : '#f8d7da',
                      color: countdown.isUnlocked ? '#155724' : 'var(--red)'
                    }}>
                      {countdown.isUnlocked ? 'READY TO OPEN' : 'LOCKED IN WAX'}
                    </span>
                  </div>

                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--ink)', margin: '0 0 6px' }}>
                    {cap.title}
                  </h4>

                  {/* Countdown Display */}
                  {!countdown.isUnlocked ? (
                    <div style={{
                      background: '#f2e8d3', padding: '10px', borderRadius: '3px',
                      fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--ink)',
                      textAlign: 'center', margin: '12px 0'
                    }}>
                      <div>
                        {countdown.days}d : {countdown.hours}h : {countdown.minutes}m : {countdown.seconds}s
                      </div>
                      <div style={{ fontSize: '9px', color: 'var(--muted)', marginTop: '2px' }}>
                        OPENS {new Date(cap.unlock_at).toLocaleDateString()}
                      </div>
                    </div>
                  ) : (
                    <div style={{
                      background: '#e2f0e7', padding: '10px', borderRadius: '3px',
                      fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--green)',
                      textAlign: 'center', margin: '12px 0'
                    }}>
                      UNLOCK DATE ARRIVED ✓
                    </div>
                  )}

                  {countdown.isUnlocked ? (
                    <button
                      className="btn-solid-sm"
                      style={{ width: '100%', fontSize: '11px' }}
                      onClick={() => setOpenedCapsule(cap)}
                    >
                      OPEN CAPSULE 📜
                    </button>
                  ) : (
                    <div style={{
                      textAlign: 'center', fontStyle: 'italic', fontSize: '12px',
                      color: 'var(--muted)'
                    }}>
                      Content protected until countdown expires.
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* UNLOCKED CAPSULE MODAL */}
      {openedCapsule && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(24, 20, 38, 0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border)',
            maxWidth: '520px', width: '100%', borderRadius: '4px', padding: '32px',
            position: 'relative'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '36px' }}>🔓</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--accent)' }}>
                THE TIME CAPSULE OPENS
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', margin: '4px 0' }}>
                {openedCapsule.title}
              </h3>
            </div>

            <div style={{
              background: '#fffaf0', border: '1px solid var(--border)',
              padding: '18px', borderRadius: '3px', fontFamily: 'var(--font-serif)',
              fontSize: '17px', lineHeight: '1.8', fontStyle: 'italic', color: 'var(--ink-soft)',
              marginBottom: '20px'
            }}>
              "{openedCapsule.content}"
            </div>

            <div style={{ textAlign: 'right' }}>
              <button className="btn-outline" onClick={() => setOpenedCapsule(null)}>
                CLOSE CAPSULE
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
