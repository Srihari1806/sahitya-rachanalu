import React, { useEffect, useRef, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const EMOJI_REACTIONS = ['❤️', '😂', '😭', '😮', '🥹', '🔥', '👏', '✨'];

export default function MessagingDrawer({ isOpen, onClose }) {
  const { state, go } = useHouse();
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState('conv-001');
  const [messages, setMessages] = useState([]);
  const [textInput, setTextInput] = useState('');
  const [shareHouseModal, setShareHouseModal] = useState(false);
  const [houseItems, setHouseItems] = useState({ memories: [], journals: [], letters: [], cinema: [] });
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    async function loadConversations() {
      const convs = await dataService.getConversations();
      setConversations(convs);
      if (convs.length > 0 && !activeConvId) {
        setActiveConvId(convs[0].id);
      }
    }
    if (isOpen) {
      loadConversations();
    }
  }, [isOpen, activeConvId]);

  useEffect(() => {
    async function loadMessages() {
      if (!activeConvId) return;
      const msgs = await dataService.getMessages(activeConvId);
      setMessages(msgs);
    }
    if (isOpen && activeConvId) {
      loadMessages();
    }
  }, [isOpen, activeConvId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function openShareHouse() {
    const m = await dataService.getMemories();
    const j = await dataService.getJournalEntries();
    const l = await dataService.getLetters();
    const c = await dataService.getCinemaEntries();
    setHouseItems({ memories: m, journals: j, letters: l, cinema: c });
    setShareHouseModal(true);
  }

  async function handleSendMessage(type = 'text', content = textInput, metadata = {}) {
    if (!content.trim() && type === 'text') return;
    const msg = await dataService.sendMessage(activeConvId, {
      type,
      content,
      metadata
    });
    setMessages((prev) => [...prev, msg]);
    setTextInput('');
  }

  function handleShareItem(itemType, item) {
    let content = '';
    let metadata = { id: item.id };

    if (itemType === 'memory') {
      content = item.title;
      metadata = {
        title: item.title,
        date: item.memory_date,
        location: item.location,
        description: item.description,
        cover: item.cover_media_url
      };
    } else if (itemType === 'journal') {
      content = item.title;
      metadata = { title: item.title, snippet: item.body.slice(0, 100) + '…', mood: item.mood };
    } else if (itemType === 'letter') {
      content = `Letter: ${item.letter_type}`;
      metadata = { letter_type: item.letter_type, greeting: item.greeting, snippet: item.body.slice(0, 80) + '…' };
    } else if (itemType === 'cinema') {
      content = item.movie?.title || 'Film reflection';
      metadata = { title: item.movie?.title, rating: item.rating, review: item.review };
    }

    handleSendMessage(itemType, content, metadata);
    setShareHouseModal(false);
  }

  function toggleVoiceNote() {
    if (isRecording) {
      clearInterval(timerRef.current);
      setIsRecording(false);
      handleSendMessage('voice_note', '🎙️ Voice note', { duration: recordingTime });
      setRecordingTime(0);
    } else {
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }
  }

  if (!isOpen) return null;

  const currentConv = conversations.find((c) => c.id === activeConvId);

  return (
    <div
      className="messaging-drawer-backdrop"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 900,
        background: 'rgba(24, 20, 38, 0.65)', backdropFilter: 'blur(3px)',
        display: 'flex', justifyContent: 'flex-end'
      }}
    >
      <div
        className="messaging-drawer"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px', height: '100%',
          background: 'var(--paper-cream)', borderLeft: '1px solid var(--border-2)',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.3)',
          display: 'flex', flexDirection: 'column',
          position: 'relative'
        }}
      >
        {/* Drawer Header */}
        <div style={{
          padding: '16px 20px', background: '#ece1ca',
          borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--accent)' }}>
              LETTERS IN FLIGHT · తపాలా
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 600, color: 'var(--ink)' }}>
              {currentConv ? currentConv.title : 'Writers’ Salon'}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--muted)' }}
          >
            ✕
          </button>
        </div>

        {/* Messages Stream */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '20px',
          display: 'flex', flexDirection: 'column', gap: '14px',
          background: 'var(--paper)'
        }}>
          {messages.map((m) => {
            const isMe = m.sender_id === 'resident-user-001';

            return (
              <div
                key={m.id}
                style={{
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  display: 'flex', flexDirection: 'column',
                  alignItems: isMe ? 'flex-end' : 'flex-start'
                }}
              >
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: '3px' }}>
                  {m.sender_name} · {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>

                {/* Text Message */}
                {m.type === 'text' && (
                  <div style={{
                    padding: '10px 14px', borderRadius: '4px',
                    background: isMe ? '#f4ecd8' : '#e8dec7',
                    border: '1px solid var(--border)',
                    boxShadow: '0 2px 8px rgba(47,42,36,0.06)',
                    fontSize: '14px', lineHeight: '1.5', color: 'var(--ink)'
                  }}>
                    {m.content}
                  </div>
                )}

                {/* Voice Note */}
                {m.type === 'voice_note' && (
                  <div style={{
                    padding: '10px 14px', borderRadius: '4px',
                    background: '#e9ddc3', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', gap: '10px',
                    fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink)'
                  }}>
                    <span>🎙️</span>
                    <span>━━━━━━━●━━━━</span>
                    <span>0:0{m.metadata?.duration || 4}</span>
                  </div>
                )}

                {/* Memory Card */}
                {m.type === 'memory' && (
                  <div style={{
                    width: '260px', padding: '14px',
                    background: '#fcf6eb', border: '1px solid var(--border-2)',
                    borderRadius: '4px', boxShadow: '0 6px 16px rgba(100,75,45,0.12)'
                  }}>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '2px',
                      color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '4px'
                    }}>
                      ✦ A SHARED MEMORY
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                      {m.metadata?.title}
                    </div>
                    {m.metadata?.location && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginBottom: '6px' }}>
                        📍 {m.metadata.location}
                      </div>
                    )}
                    <p style={{ fontSize: '12px', fontStyle: 'italic', margin: '0 0 10px', color: 'var(--ink-soft)' }}>
                      "{m.metadata?.description || 'Preserved in the house'}"
                    </p>
                    <button
                      className="btn-outline"
                      style={{ width: '100%', fontSize: '10px', padding: '5px' }}
                      onClick={() => { onClose(); go('drawer'); }}
                    >
                      OPEN MEMORY →
                    </button>
                  </div>
                )}

                {/* Journal Card */}
                {m.type === 'journal' && (
                  <div style={{
                    width: '240px', padding: '12px',
                    background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '4px'
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--accent)', letterSpacing: '1px' }}>
                      📔 JOURNAL EXCERPT
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 600, margin: '3px 0' }}>
                      {m.metadata?.title}
                    </div>
                    <div style={{ fontStyle: 'italic', fontSize: '12px', color: 'var(--ink-soft)' }}>
                      "{m.metadata?.snippet}"
                    </div>
                  </div>
                )}

                {/* Cinema Card */}
                {m.type === 'cinema' && (
                  <div style={{
                    width: '240px', padding: '12px',
                    background: '#efe3cf', border: '1px solid var(--border)',
                    borderRadius: '4px'
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: '#8a4b2a', letterSpacing: '1px' }}>
                      🎞️ CINEMA REFLECTION
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 600, margin: '3px 0' }}>
                      {m.metadata?.title} {'★'.repeat(Math.round(m.metadata?.rating || 5))}
                    </div>
                    <div style={{ fontStyle: 'italic', fontSize: '12px', color: 'var(--ink-soft)' }}>
                      "{m.metadata?.review?.slice(0, 80)}…"
                    </div>
                  </div>
                )}

              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Vintage Chat Composer */}
        <div style={{
          padding: '14px 18px', background: '#f5ecd6',
          borderTop: '1px solid var(--border)'
        }}>

          {/* Composer Tools Bar */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
            <button
              title="Share From The House"
              onClick={openShareHouse}
              style={{
                background: 'var(--accent)', color: '#fff', border: 'none',
                borderRadius: '3px', padding: '4px 8px', fontSize: '11px',
                fontFamily: 'var(--font-mono)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'
              }}
            >
              ✨ SHARE FROM HOUSE
            </button>
            <button
              title="Record Voice Note"
              onClick={toggleVoiceNote}
              style={{
                background: isRecording ? 'var(--red)' : 'none',
                color: isRecording ? '#fff' : 'var(--ink)',
                border: '1px solid var(--border)',
                borderRadius: '3px', padding: '4px 8px', fontSize: '12px', cursor: 'pointer'
              }}
            >
              🎙️ {isRecording ? `${recordingTime}s (stop)` : ''}
            </button>
            <button
              title="Send Photo"
              onClick={() => handleSendMessage('text', '📷 [Placed a photograph from the study]')}
              style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer' }}
            >
              📷
            </button>
            <button
              title="Emoji"
              onClick={() => setTextInput((prev) => prev + ' ❤️')}
              style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer' }}
            >
              😊
            </button>
          </div>

          {/* Input Row */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              style={{
                flex: 1, padding: '10px 14px', borderRadius: '3px',
                border: '1px solid var(--border)', background: '#fffaf0',
                fontFamily: 'var(--font-serif)', fontSize: '15px'
              }}
              placeholder="write into the salon…"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('text')}
            />
            <button
              className="btn-solid-sm"
              onClick={() => handleSendMessage('text')}
              style={{ padding: '0 16px' }}
            >
              SEND
            </button>
          </div>
        </div>

        {/* Share From House Modal */}
        {shareHouseModal && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 10,
            background: 'var(--paper-cream)', padding: '24px', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', margin: 0 }}>
                Share From The House
              </h4>
              <button
                onClick={() => setShareHouseModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Memories */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px', marginBottom: '8px' }}>
                YOUR MEMORIES:
              </div>
              {houseItems.memories.map((m) => (
                <div
                  key={m.id}
                  onClick={() => handleShareItem('memory', m)}
                  style={{
                    padding: '8px 12px', background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '3px', marginBottom: '6px', cursor: 'pointer'
                  }}
                >
                  <strong>{m.title}</strong>
                  <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{m.location} · {m.memory_date}</div>
                </div>
              ))}
            </div>

            {/* Journals */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px', marginBottom: '8px' }}>
                JOURNAL PAGES:
              </div>
              {houseItems.journals.map((j) => (
                <div
                  key={j.id}
                  onClick={() => handleShareItem('journal', j)}
                  style={{
                    padding: '8px 12px', background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '3px', marginBottom: '6px', cursor: 'pointer'
                  }}
                >
                  <strong>{j.title}</strong>
                  <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{j.mood}</div>
                </div>
              ))}
            </div>

            {/* Cinema */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px', marginBottom: '8px' }}>
                CINEMA DIARY:
              </div>
              {houseItems.cinema.map((c) => (
                <div
                  key={c.id}
                  onClick={() => handleShareItem('cinema', c)}
                  style={{
                    padding: '8px 12px', background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '3px', marginBottom: '6px', cursor: 'pointer'
                  }}
                >
                  <strong>{c.movie?.title}</strong>
                  <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{'★'.repeat(Math.round(c.rating))} · {c.watch_date}</div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
