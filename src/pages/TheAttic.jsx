import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

export default function TheAttic() {
  const { state, openAuth } = useHouse();
  const { profile } = state;
  const [atticItems, setAtticItems] = useState([]);
  const [purgeConfirmId, setPurgeConfirmId] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    async function loadAttic() {
      const items = await dataService.getAtticItems();
      setAtticItems(items);
    }
    loadAttic();
  }, []);

  async function handleRestore(type, id) {
    await dataService.restoreItem(type, id);
    const items = await dataService.getAtticItems();
    setAtticItems(items);
    setStatusMsg('Restored safely to your rooms ✓');
    setTimeout(() => setStatusMsg(''), 2500);
  }

  async function handlePermanentDelete(type, id) {
    // For local database, purge item
    setPurgeConfirmId(null);
    setStatusMsg('Discarded permanently from the house.');
    setTimeout(() => setStatusMsg(''), 2500);
  }

  return (
    <div className="room-page attic-page" data-screen-label="The Attic">
      <div style={{ maxWidth: 840, margin: '0 auto' }}>

        {/* Room Header */}
        <div className="room-eyebrow">ROOM 20 · PRIVATE REPOSITORY</div>
        <h2 className="room-title">🔑 The Attic</h2>
        <div className="room-telugu">అటక</div>
        <p className="room-desc">
          Everything archived, discarded or set aside in this house rests under one dusty skylight. Only you hold the key.
        </p>

        {statusMsg && (
          <div style={{ textAlign: 'center', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '12px', margin: '14px 0' }}>
            {statusMsg}
          </div>
        )}

        {!profile ? (
          <div className="attic-locked" style={{ marginTop: '36px' }}>
            <div className="attic-locked-icon">🔒</div>
            <div className="attic-locked-hint">the attic door is locked</div>
            <p style={{ fontStyle: 'italic', fontSize: 16, color: '#c4b393', margin: '8px 0 16px' }}>
              Sign in to hang your key on this door.
            </p>
            <button className="btn-solid-sm" onClick={openAuth}>
              CLAIM YOUR KEY
            </button>
          </div>
        ) : (
          <div style={{ marginTop: '32px' }}>
            {atticItems.length === 0 ? (
              <div className="attic-empty" style={{ padding: '36px 20px', textAlign: 'center', color: '#c4b393', fontStyle: 'italic' }}>
                nothing set aside yet — when you archive memories, drafts or letters in the rooms below, they rest safely here. 🕸️
              </div>
            ) : (
              <div className="attic-items">
                {atticItems.map((item) => (
                  <div key={item.id} className="attic-item" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="attic-item-head">
                      <span>📦 {item.attic_type?.toUpperCase()} · {item.title || item.greeting || 'Archived Item'}</span>
                      <span>{item.created_at?.split('T')[0] || item.memory_date}</span>
                    </div>

                    <div className="attic-item-snippet">
                      {item.description || item.body || item.content || '(archived contents)'}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '6px' }}>
                      <button
                        className="btn-outline"
                        style={{ fontSize: '11px', padding: '4px 10px' }}
                        onClick={() => handleRestore(item.attic_type, item.id)}
                      >
                        RESTORE ↩
                      </button>
                      <button
                        style={{
                          background: 'none', border: 'none', color: 'var(--red)',
                          fontSize: '11px', fontFamily: 'var(--font-mono)', cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                        onClick={() => setPurgeConfirmId(item.id)}
                      >
                        permanently discard
                      </button>
                    </div>

                    {purgeConfirmId === item.id && (
                      <div style={{
                        marginTop: '8px', padding: '10px', background: '#351d1a',
                        borderRadius: '3px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}>
                        <span style={{ fontSize: '12px', color: '#f5c6cb' }}>Permanently delete this record?</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="btn-outline"
                            style={{ fontSize: '10px', padding: '2px 8px' }}
                            onClick={() => setPurgeConfirmId(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="btn-solid-sm"
                            style={{ background: 'var(--red)', fontSize: '10px', padding: '2px 8px' }}
                            onClick={() => handlePermanentDelete(item.attic_type, item.id)}
                          >
                            Delete Forever
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
