import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';
import { memoryGraphService } from '../services/memoryGraphService.js';

export default function MemoryDrawer() {
  const { state, update, go } = useHouse();
  const drawerOpen = state.drawerOpen;
  const [memories, setMemories] = useState([]);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [createModal, setCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newCover, setNewCover] = useState('');

  useEffect(() => {
    async function loadMemories() {
      const m = await dataService.getMemories();
      setMemories(m);
      if (m.length > 0 && !selectedMemory) {
        const narrative = await memoryGraphService.getMemoryNarrative(m[0].id);
        setSelectedMemory(narrative);
      }
    }
    loadMemories();
  }, []);

  async function handleSelectMemory(memId) {
    const narrative = await memoryGraphService.getMemoryNarrative(memId);
    setSelectedMemory(narrative);
  }

  async function handleCreateMemory() {
    if (!newTitle.trim()) return;
    const created = await dataService.createMemory({
      title: newTitle.trim(),
      description: newDesc,
      location: newLocation,
      memory_date: newDate,
      cover_media_url: newCover || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
      visibility: 'private'
    });
    const updated = await dataService.getMemories();
    setMemories(updated);
    handleSelectMemory(created.id);
    setCreateModal(false);
    setNewTitle('');
    setNewDesc('');
    setNewLocation('');
  }

  return (
    <div className="room-page drawer-page" data-screen-label="Memory Drawer">
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>

        {/* Room Header */}
        <div className="room-eyebrow">ROOM 08 · MEMORY ROOM</div>
        <h2 className="room-title">The Memory Drawer</h2>
        <div className="room-telugu">జ్ఞాపకాల సొరుగు</div>
        <p className="room-desc">
          The memory graph is the heart of this house. One drawer connects your photographs, journals, songs, tickets, and letters into a single story.
        </p>

        {/* Drawer Pull Handle */}
        <div style={{ marginTop: 36 }}>
          <button
            className="drawer-handle"
            onClick={() => update((s) => ({ drawerOpen: !s.drawerOpen }))}
          >
            <div className="drawer-pull" />
            <div className="drawer-hint">
              {drawerOpen ? 'slide it shut' : 'pull the memory drawer open'}
            </div>
          </button>

          {/* Drawer Interior */}
          <div className="drawer-content" style={{ maxHeight: drawerOpen ? 1200 : 0 }}>
            <div className="drawer-inner" style={{ padding: '32px 28px' }}>

              {/* Drawer Top Controls */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderBottom: '1px solid #4a3a29', paddingBottom: '14px', marginBottom: '24px',
                flexWrap: 'wrap', gap: '10px'
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#c9a15a', letterSpacing: '2px' }}>
                  DRAWER CONTENTS · {memories.length} MEMORIES PRESERVED
                </div>
                <button
                  className="btn-solid-sm"
                  onClick={() => setCreateModal(true)}
                  style={{ background: 'var(--red)', fontSize: '11px' }}
                >
                  + KEEP A NEW MEMORY
                </button>
              </div>

              {/* Drawer Layout: Memory List + Memory Story Unfolded */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>

                {/* Left Column: Memories Selector */}
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#b9a383', letterSpacing: '1px', marginBottom: '12px' }}>
                    SELECT A MEMORY TO UNFOLD:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {memories.map((m) => {
                      const isSelected = selectedMemory?.id === m.id;
                      return (
                        <div
                          key={m.id}
                          onClick={() => handleSelectMemory(m.id)}
                          style={{
                            padding: '12px 16px', borderRadius: '4px',
                            background: isSelected ? '#3a2d1f' : '#271f16',
                            border: `1px solid ${isSelected ? 'var(--gold)' : '#4a3a28'}`,
                            cursor: 'pointer', transition: 'all 0.2s ease',
                            boxShadow: isSelected ? '0 4px 14px rgba(0,0,0,0.3)' : 'none'
                          }}
                        >
                          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: '#f3e8cf', fontWeight: 600 }}>
                            {m.title}
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#b9a383', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                            <span>📍 {m.location || 'Undisclosed'}</span>
                            <span>{m.memory_date}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Physical Keepsakes Stored in Drawer */}
                  <div style={{ marginTop: '28px', borderTop: '1px dashed #4a3a28', paddingTop: '18px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#b9a383', letterSpacing: '1px', marginBottom: '10px' }}>
                      KEEPSAKES &amp; SOUVENIRS IN THIS DRAWER:
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <div className="drawer-stub" style={{ background: '#f3e8cf', color: '#6b4a2f', transform: 'rotate(-2deg)' }}>
                        <div style={{ letterSpacing: 2, fontSize: 11 }}>APSRTC</div>
                        <div>VJA → HYD · 1998</div>
                      </div>
                      <div className="drawer-stub" style={{ background: '#fdf3ec', color: '#a5624c', transform: 'rotate(1.5deg)' }}>
                        <div style={{ letterSpacing: 2, fontSize: 11 }}>SANDHYA 70MM</div>
                        <div>MATINEE · ROW K 12</div>
                      </div>
                      <div className="drawer-flower">pressed<br />gulmohar</div>
                      <div className="drawer-note">"milk, stamps,<br />and one good sentence"</div>
                    </div>
                  </div>

                </div>

                {/* Right Column: Unfolded Memory Story (The Memory Graph in Action) */}
                <div>
                  {selectedMemory ? (
                    <div style={{
                      background: '#fffaf0', border: '1px solid #d4c3a3',
                      borderRadius: '4px', padding: '24px', color: 'var(--ink)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
                      backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 28px, rgba(160,120,100,0.06) 28px 29px)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent)', letterSpacing: '2px' }}>
                            A MEMORY UNFOLDED · {selectedMemory.memory_date}
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', margin: '4px 0 2px' }}>
                            {selectedMemory.title}
                          </h3>
                          {selectedMemory.location && (
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                              📍 {selectedMemory.location}
                            </div>
                          )}
                        </div>
                        <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '2px', background: '#ede3cb' }}>
                          {selectedMemory.visibility.toUpperCase()}
                        </span>
                      </div>

                      {selectedMemory.cover_media_url && (
                        <img
                          src={selectedMemory.cover_media_url}
                          alt={selectedMemory.title}
                          style={{
                            width: '100%', height: '180px', objectFit: 'cover',
                            borderRadius: '3px', marginBottom: '16px',
                            boxShadow: '0 4px 14px rgba(0,0,0,0.1)'
                          }}
                        />
                      )}

                      <p style={{ fontStyle: 'italic', fontSize: '16px', lineHeight: '1.7', color: 'var(--ink-soft)', margin: '0 0 20px' }}>
                        "{selectedMemory.description}"
                      </p>

                      {/* Connected Nodes in the Memory Graph */}
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '1px', color: 'var(--muted)', marginBottom: '12px' }}>
                          CONNECTED TO THIS MEMORY ({selectedMemory.links?.length || 0} LINKS):
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {(selectedMemory.links || []).map((link, idx) => (
                            <div
                              key={idx}
                              style={{
                                padding: '8px 12px', background: '#f8f0de',
                                border: '1px solid var(--border)', borderRadius: '3px',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                fontSize: '13px'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span>
                                  {link.entity_type === 'photo' && '📷'}
                                  {link.entity_type === 'journal' && '📖'}
                                  {link.entity_type === 'letter' && '✉️'}
                                  {link.entity_type === 'movie' && '🎬'}
                                  {link.entity_type === 'song' && '🎵'}
                                  {link.entity_type === 'external_item' && '🔗'}
                                </span>
                                <strong>{link.item?.title || link.item?.caption || link.relationship}</strong>
                              </div>
                              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)' }}>
                                {link.entity_type}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div style={{ color: '#b9a383', fontStyle: 'italic', textAlign: 'center', padding: '40px' }}>
                      Select a memory to open its story.
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>

      {/* CREATE NEW COMPOSITE MEMORY MODAL */}
      {createModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(24, 20, 38, 0.75)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: 'var(--paper-cream)', border: '1px solid var(--border)',
            maxWidth: '480px', width: '100%', borderRadius: '4px', padding: '28px'
          }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', margin: '0 0 16px', color: 'var(--ink)' }}>
              Keep a New Memory
            </h3>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                MEMORY TITLE
              </label>
              <input
                className="account-input"
                style={{ width: '100%' }}
                placeholder="e.g. First trip to Vizag, The Last Day of College..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                  DATE
                </label>
                <input
                  type="date"
                  className="account-input"
                  style={{ width: '100%' }}
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                  LOCATION (OPTIONAL)
                </label>
                <input
                  className="account-input"
                  style={{ width: '100%' }}
                  placeholder="e.g. Hyderabad, Vizag..."
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '4px' }}>
                WHAT HAPPENED? (THE STORY)
              </label>
              <textarea
                className="account-input"
                style={{ width: '100%', height: '80px' }}
                placeholder="The sun was setting behind the railway platform when..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn-outline" onClick={() => setCreateModal(false)}>CANCEL</button>
              <button className="btn-solid" onClick={handleCreateMemory}>KEEP IN DRAWER</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
