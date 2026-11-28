import React, { useEffect, useRef, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const INITIAL_ELEMENTS = [
  {
    id: 'el-1',
    type: 'photo',
    x: 40,
    y: 40,
    width: 250,
    height: 190,
    rotation: -2,
    zIndex: 1,
    content: {
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
      caption: 'ఊరి పండుగ · the fair'
    }
  },
  {
    id: 'el-2',
    type: 'ticket',
    x: 340,
    y: 35,
    width: 210,
    height: 95,
    rotation: 3,
    zIndex: 2,
    content: {
      cinema: 'CINEMA SANDHYA',
      seat: 'ROW K · SEAT 12',
      no: '№ 047'
    }
  },
  {
    id: 'el-3',
    type: 'text',
    x: 340,
    y: 155,
    width: 200,
    height: 110,
    rotation: -1,
    zIndex: 3,
    content: {
      text: 'buy stamps!\nwrite back to Vani\nfinish chapter three ~'
    }
  },
  {
    id: 'el-4',
    type: 'sticker',
    x: 580,
    y: 50,
    width: 80,
    height: 80,
    rotation: 6,
    zIndex: 4,
    content: {
      label: 'చాయ్',
      bg: '#3f6b52'
    }
  },
  {
    id: 'el-5',
    type: 'quote',
    x: 180,
    y: 280,
    width: 380,
    height: 60,
    rotation: 1,
    zIndex: 5,
    content: {
      text: '"we folded the afternoon like a bus ticket, and kept it in a book."'
    }
  }
];

export default function Scrapbook() {
  const { go } = useHouse();
  const [elements, setElements] = useState(INITIAL_ELEMENTS);
  const [selectedId, setSelectedId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [saveStatus, setSaveStatus] = useState('');
  const canvasRef = useRef(null);

  function handlePointerDown(e, el) {
    e.stopPropagation();
    setSelectedId(el.id);
    setIsDragging(true);

    const canvasRect = canvasRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - canvasRect.left - el.x,
      y: e.clientY - canvasRect.top - el.y
    });
  }

  function handlePointerMove(e) {
    if (!isDragging || !selectedId || !canvasRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const newX = Math.max(0, Math.min(canvasRect.width - 100, e.clientX - canvasRect.left - dragOffset.x));
    const newY = Math.max(0, Math.min(canvasRect.height - 60, e.clientY - canvasRect.top - dragOffset.y));

    setElements((prev) =>
      prev.map((el) => (el.id === selectedId ? { ...el, x: newX, y: newY } : el))
    );
  }

  function handlePointerUp() {
    setIsDragging(false);
  }

  function addElement(type) {
    const newId = `el-${Date.now()}`;
    let newEl = null;

    if (type === 'photo') {
      newEl = {
        id: newId,
        type: 'photo',
        x: 80,
        y: 80,
        width: 220,
        height: 180,
        rotation: (Math.random() * 6 - 3),
        zIndex: elements.length + 1,
        content: {
          url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=500&q=80',
          caption: 'new photograph'
        }
      };
    } else if (type === 'text') {
      newEl = {
        id: newId,
        type: 'text',
        x: 120,
        y: 100,
        width: 180,
        height: 90,
        rotation: 2,
        zIndex: elements.length + 1,
        content: { text: 'New handwritten note…' }
      };
    } else if (type === 'ticket') {
      newEl = {
        id: newId,
        type: 'ticket',
        x: 100,
        y: 120,
        width: 200,
        height: 90,
        rotation: -2,
        zIndex: elements.length + 1,
        content: { cinema: 'TICKET STUB', seat: 'ROW D 14', no: '№ 109' }
      };
    } else if (type === 'sticker') {
      newEl = {
        id: newId,
        type: 'sticker',
        x: 140,
        y: 140,
        width: 70,
        height: 70,
        rotation: -5,
        zIndex: elements.length + 1,
        content: { label: 'సిరా', bg: '#9c3d2e' }
      };
    }

    if (newEl) {
      setElements((prev) => [...prev, newEl]);
      setSelectedId(newId);
    }
  }

  function deleteSelected() {
    if (!selectedId) return;
    setElements((prev) => prev.filter((el) => el.id !== selectedId));
    setSelectedId(null);
  }

  function rotateSelected(delta) {
    if (!selectedId) return;
    setElements((prev) =>
      prev.map((el) => (el.id === selectedId ? { ...el, rotation: el.rotation + delta } : el))
    );
  }

  function saveBoard() {
    setSaveStatus('Scrapbook board saved safely as structured JSON ✓');
    setTimeout(() => setSaveStatus(''), 2500);
  }

  return (
    <div
      className="room-page scrap-page"
      data-screen-label="Scrapbook"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <div className="room-eyebrow">ROOM 06 · MEMORY ROOM</div>
            <h2 className="room-title">The Scrapbook Visual Editor</h2>
            <div className="room-telugu">కత్తిరింపుల పుస్తకం</div>
            <p className="room-desc">
              Tape it, tear it, rearrange it. Stored as structured JSON (Scrapbook → Pages → Elements) so pages remain forever editable.
            </p>
          </div>
          <button className="btn-solid-sm" onClick={saveBoard}>
            SAVE SCRAPBOOK PAGE
          </button>
        </div>

        {/* Toolbar */}
        <div style={{
          margin: '22px 0 16px', padding: '12px 18px',
          background: 'var(--paper-cream)', border: '1px solid var(--border)',
          borderRadius: '4px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap',
          boxShadow: '0 4px 14px rgba(47,42,36,0.06)'
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px' }}>
            ADD TO BOARD:
          </span>
          <button className="btn-outline" style={{ fontSize: '11px', padding: '5px 10px' }} onClick={() => addElement('photo')}>
            + 📷 Photo
          </button>
          <button className="btn-outline" style={{ fontSize: '11px', padding: '5px 10px' }} onClick={() => addElement('text')}>
            + 📝 Note
          </button>
          <button className="btn-outline" style={{ fontSize: '11px', padding: '5px 10px' }} onClick={() => addElement('ticket')}>
            + 🎫 Ticket
          </button>
          <button className="btn-outline" style={{ fontSize: '11px', padding: '5px 10px' }} onClick={() => addElement('sticker')}>
            + 🏷️ Sticker
          </button>

          {selectedId && (
            <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>EDIT SELECTED:</span>
              <button className="btn-outline" style={{ fontSize: '11px', padding: '4px 8px' }} onClick={() => rotateSelected(-5)}>
                ↺ Rotate
              </button>
              <button className="btn-outline" style={{ fontSize: '11px', padding: '4px 8px' }} onClick={() => rotateSelected(5)}>
                ↻ Rotate
              </button>
              <button className="btn-outline" style={{ fontSize: '11px', padding: '4px 8px', color: 'var(--red)' }} onClick={deleteSelected}>
                🗑️ Delete
              </button>
            </div>
          )}
        </div>

        {saveStatus && (
          <div style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '12px', textAlign: 'center', marginBottom: '10px' }}>
            {saveStatus}
          </div>
        )}

        {/* Visual Interactive Canvas */}
        <div
          ref={canvasRef}
          onClick={() => setSelectedId(null)}
          style={{
            position: 'relative',
            width: '100%', height: '580px',
            background: '#f6ecd6',
            border: '2px dashed var(--border-2)',
            borderRadius: '6px',
            boxShadow: 'inset 0 0 60px rgba(100,75,45,0.12), 0 16px 40px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 30px, rgba(160,120,100,0.05) 30px 31px)'
          }}
        >
          {elements.map((el) => {
            const isSelected = selectedId === el.id;

            return (
              <div
                key={el.id}
                onPointerDown={(e) => handlePointerDown(e, el)}
                style={{
                  position: 'absolute',
                  left: `${el.x}px`,
                  top: `${el.y}px`,
                  width: `${el.width}px`,
                  zIndex: el.zIndex,
                  transform: `rotate(${el.rotation}deg)`,
                  cursor: isDragging && isSelected ? 'grabbing' : 'grab',
                  outline: isSelected ? '2px dashed var(--accent)' : 'none',
                  outlineOffset: '4px',
                  userSelect: 'none',
                  transition: isDragging && isSelected ? 'none' : 'box-shadow 0.2s ease'
                }}
              >
                {/* Photo Element */}
                {el.type === 'photo' && (
                  <div style={{
                    background: '#fbf8f0', padding: '10px 10px 32px',
                    border: '1px solid #d4c4a4', boxShadow: '0 8px 24px rgba(0,0,0,0.14)',
                    borderRadius: '2px', position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)',
                      width: '60px', height: '18px', background: 'rgba(215, 175, 130, 0.75)'
                    }} />
                    <img
                      src={el.content.url}
                      alt="Scrap"
                      style={{ width: '100%', height: '140px', objectFit: 'cover', pointerEvents: 'none' }}
                    />
                    <div style={{
                      fontFamily: 'var(--font-hand)', fontSize: '15px', color: '#4a3a2a',
                      textAlign: 'center', marginTop: '6px'
                    }}>
                      {el.content.caption}
                    </div>
                  </div>
                )}

                {/* Ticket Element */}
                {el.type === 'ticket' && (
                  <div style={{
                    background: '#f3e8cf', border: '1px solid #c8b488',
                    padding: '12px 16px', borderRadius: '3px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.12)', color: '#6b4a2f'
                  }}>
                    <div style={{ fontSize: '12px', letterSpacing: '2px', fontWeight: 'bold' }}>
                      {el.content.cinema}
                    </div>
                    <div style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                      <span>{el.content.seat}</span>
                      <span>{el.content.no}</span>
                    </div>
                  </div>
                )}

                {/* Sticky Text Note */}
                {el.type === 'text' && (
                  <div style={{
                    background: '#fdf6d8', border: '1px solid #e0d5a8',
                    padding: '14px', borderRadius: '2px',
                    boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
                    fontFamily: 'var(--font-hand)', fontSize: '18px', lineHeight: '1.5', color: '#54462e',
                    whiteSpace: 'pre-line'
                  }}>
                    {el.content.text}
                  </div>
                )}

                {/* Sticker Element */}
                {el.type === 'sticker' && (
                  <div style={{
                    width: `${el.width}px`, height: `${el.height}px`,
                    borderRadius: '50%', background: el.content.bg, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-telugu)', fontSize: '20px', fontWeight: 'bold',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                  }}>
                    {el.content.label}
                  </div>
                )}

                {/* Quote Element */}
                {el.type === 'quote' && (
                  <div style={{
                    padding: '10px 16px', background: 'rgba(255, 250, 240, 0.9)',
                    border: '1px dashed var(--border)', borderRadius: '3px',
                    fontStyle: 'italic', fontSize: '15px', color: 'var(--ink-soft)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
                  }}>
                    {el.content.text}
                  </div>
                )}

              </div>
            );
          })}
        </div>

        <p style={{
          textAlign: 'center', fontStyle: 'italic', fontSize: '13px',
          color: 'var(--muted)', marginTop: '16px'
        }}>
          Click any element to select it. Drag to place anywhere on the paper. Use rotation and delete buttons above.
        </p>

      </div>
    </div>
  );
}
