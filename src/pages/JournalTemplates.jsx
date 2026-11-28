import React, { useEffect, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { dataService } from '../services/dataService.js';

const TEMPLATES = [
  {
    id: 'pressed_flowers',
    name: 'Pressed Flowers Diary',
    telugu: 'ఎండిన పూల డైరీ',
    color: '#fdf3ec',
    borderColor: '#e3c9bb',
    accentColor: '#a5624c',
    prompt: 'Today the gulmohar dropped its first petal on my page, so I kept it…',
    pattern: 'repeating-linear-gradient(0deg,transparent 0 27px,rgba(160,120,100,.2) 27px 28px)'
  },
  {
    id: 'midnight_marginalia',
    name: 'Midnight Marginalia',
    telugu: 'అర్ధరాత్రి రాతలు',
    color: '#221e2e',
    borderColor: '#3c3550',
    accentColor: '#c9a15a',
    prompt: 'For the thoughts that only arrive when everyone else is asleep — wide margins and faint lines…',
    pattern: 'repeating-linear-gradient(0deg,transparent 0 27px,rgba(200,180,230,.1) 27px 28px)',
    isDark: true
  },
  {
    id: 'travel_diary',
    name: "Wanderer's Log",
    telugu: 'ప్రయాణీకుడి డైరీ',
    color: '#f3e8cf',
    borderColor: '#d0bb8f',
    accentColor: '#6b4a2f',
    prompt: 'Window seat, as always. The rails remember every town we passed through…',
    pattern: 'none'
  },
  {
    id: 'rainy_evening',
    name: 'Rainy Evening',
    telugu: 'వాన సాయంత్రం',
    color: '#f1f5f7',
    borderColor: '#c0d2dc',
    accentColor: '#436d80',
    prompt: 'The rain smells of old stones. Two glasses of chai on the windowsill…',
    pattern: 'repeating-linear-gradient(75deg,transparent 0 24px,rgba(190,210,225,.2) 24px 25px)'
  },
  {
    id: 'childhood_memory',
    name: 'Childhood Courtyard',
    telugu: 'చిన్ననాటి జ్ఞాపకాలు',
    color: '#faf4e6',
    borderColor: '#e2d3b3',
    accentColor: '#8a5c2d',
    prompt: 'Grandmother sitting under the guava tree with the radio playing morning raagas…',
    pattern: 'none'
  },
  {
    id: 'film_journal',
    name: 'Film Journal',
    telugu: 'సినిమా పుటలు',
    color: '#1f1b26',
    borderColor: '#372f44',
    accentColor: '#e0a658',
    prompt: 'The projector flicker had barely stopped when we walked into the midnight street…',
    pattern: 'none',
    isDark: true
  },
  {
    id: 'friendship',
    name: 'Friendship & Letters',
    telugu: 'స్నేహం',
    color: '#fbf5f2',
    borderColor: '#e8d2c8',
    accentColor: '#9c4a3d',
    prompt: 'We promised never to forget this afternoon by the lake…',
    pattern: 'none'
  },
  {
    id: 'graduation',
    name: 'The Last Day',
    telugu: 'కళాశాల వీడ్కోలు',
    color: '#f4f0e6',
    borderColor: '#d9cfb8',
    accentColor: '#5c543f',
    prompt: 'Torn notebooks, signatures on white shirts, and the last local train home…',
    pattern: 'none'
  },
  {
    id: 'freeform',
    name: 'Freeform Paper',
    telugu: 'ఖాళీ కాగితం',
    color: '#fdf9ee',
    borderColor: '#d4c3a3',
    accentColor: '#2f2a24',
    prompt: 'Begin anywhere but the beginning…',
    pattern: 'none'
  }
];

const MOODS = ['🌧️ Nostalgic', '☕ Quiet', '✨ Joyful', '🌙 Pensive', '🍂 Melancholy', '🔥 Inspired'];

export default function JournalTemplates() {
  const { go } = useHouse();
  const [journals, setJournals] = useState([]);
  const [activeModal, setActiveModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState(MOODS[0]);
  const [location, setLocation] = useState('');
  const [tags, setTags] = useState('');
  const [visibility, setVisibility] = useState('private');
  const [autosaveState, setAutosaveState] = useState('Saved just now.');

  useEffect(() => {
    async function loadJournals() {
      const data = await dataService.getJournalEntries();
      setJournals(data);
    }
    loadJournals();
  }, []);

  function handleOpenTemplate(tmpl) {
    setSelectedTemplate(tmpl);
    setTitle('');
    setBody(tmpl.prompt);
    setActiveModal(true);
  }

  async function handleSaveEntry() {
    if (!body.trim()) return;
    setAutosaveState('Inking page...');

    const newEntry = await dataService.createJournalEntry({
      title: title.trim() || `${selectedTemplate.name} Entry`,
      template: selectedTemplate.id,
      mood,
      body,
      location: location.trim() || null,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      visibility
    });

    setJournals((prev) => [newEntry, ...prev]);
    setAutosaveState('Saved just now.');
    setTimeout(() => setActiveModal(false), 600);
  }

  return (
    <div className="room-page journal-page" data-screen-label="Journal Templates">
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>

        {/* Room Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="room-eyebrow">ROOM 03 · JOURNAL ROOM</div>
            <h2 className="room-title">Vintage Journal Templates</h2>
            <div className="room-telugu">పాత డైరీ పుటలు</div>
            <p className="room-desc">
              Choose a page, and begin anywhere but the beginning. Private by default.
            </p>
          </div>
          <button
            className="btn-solid"
            onClick={() => handleOpenTemplate(TEMPLATES[8])}
            style={{ padding: '10px 20px', fontSize: '13px' }}
          >
            + WRITE A FRESH PAGE
          </button>
        </div>

        {/* Templates Grid (9 Templates) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '24px', marginTop: '36px'
        }}>
          {TEMPLATES.map((tmpl, idx) => {
            const rot = (idx % 3 - 1) * 0.8;

            return (
              <div
                key={tmpl.id}
                style={{
                  background: tmpl.color,
                  border: `1px solid ${tmpl.borderColor}`,
                  borderRadius: '4px',
                  padding: '24px',
                  boxShadow: '0 8px 24px rgba(47,42,36,0.1)',
                  transform: `rotate(${rot}deg)`,
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  backgroundImage: tmpl.pattern,
                  minHeight: '260px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div style={{ fontFamily: 'var(--font-hand)', fontSize: '26px', color: tmpl.accentColor }}>
                      {tmpl.name}
                    </div>
                    <div style={{ fontFamily: 'var(--font-telugu)', fontSize: '15px', color: tmpl.isDark ? '#c9a15a' : 'var(--muted)' }}>
                      {tmpl.telugu}
                    </div>
                  </div>

                  <p style={{
                    fontStyle: 'italic', fontSize: '15px', lineHeight: '1.7',
                    color: tmpl.isDark ? '#b9b1cf' : 'var(--ink-soft)', margin: '14px 0 20px'
                  }}>
                    "{tmpl.prompt}"
                  </p>
                </div>

                <button
                  className="btn-outline journal-use-btn"
                  onClick={() => handleOpenTemplate(tmpl)}
                  style={{
                    borderColor: tmpl.accentColor,
                    color: tmpl.isDark ? '#e8e2d5' : tmpl.accentColor
                  }}
                >
                  USE THIS TEMPLATE →
                </button>
              </div>
            );
          })}
        </div>

        {/* Existing Journal Entries on the Desk */}
        {journals.length > 0 && (
          <div style={{ marginTop: '56px', borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '16px' }}>
              YOUR WRITTEN PAGES ({journals.length})
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {journals.map((j) => (
                <div
                  key={j.id}
                  style={{
                    background: '#fdf9ee', border: '1px solid var(--border)',
                    borderRadius: '4px', padding: '18px',
                    boxShadow: '0 4px 14px rgba(47,42,36,0.06)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: '6px' }}>
                    <span>{j.mood || 'Reflective'}</span>
                    <span>{j.created_at.split('T')[0]}</span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', margin: '0 0 8px', color: 'var(--ink)' }}>
                    {j.title}
                  </h4>
                  <p style={{ fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6', color: 'var(--ink-soft)', margin: 0 }}>
                    "{j.body.slice(0, 120)}…"
                  </p>
                  {j.location && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--gold)', marginTop: '10px' }}>
                      📍 {j.location}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* RICH JOURNAL WRITING MODAL */}
      {activeModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(24, 20, 38, 0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: selectedTemplate.color,
            border: `1px solid ${selectedTemplate.borderColor}`,
            maxWidth: '640px', width: '100%', borderRadius: '4px', padding: '32px',
            boxShadow: '0 24px 70px rgba(0,0,0,0.4)',
            color: selectedTemplate.isDark ? '#e8e2d5' : 'var(--ink)',
            maxHeight: '90vh', overflowY: 'auto'
          }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: selectedTemplate.accentColor }}>
                  {selectedTemplate.name.toUpperCase()}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', margin: '2px 0' }}>
                  Write into the House
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: 'inherit' }}
              >
                ✕
              </button>
            </div>

            {/* Title & Mood */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
              <input
                className="account-input"
                style={{
                  flex: 1, background: selectedTemplate.isDark ? '#2c2538' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  fontSize: '16px', fontWeight: 600
                }}
                placeholder="Title of this page…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <select
                style={{
                  padding: '10px', background: selectedTemplate.isDark ? '#2c2538' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  borderRadius: '3px', fontFamily: 'var(--font-mono)', fontSize: '12px'
                }}
                value={mood}
                onChange={(e) => setMood(e.target.value)}
              >
                {MOODS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            {/* Body */}
            <div style={{ marginBottom: '16px' }}>
              <textarea
                style={{
                  width: '100%', height: '220px', padding: '16px',
                  background: selectedTemplate.isDark ? '#282133' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  borderRadius: '4px', fontFamily: 'var(--font-serif)', fontSize: '17px',
                  lineHeight: '1.8'
                }}
                placeholder="Take your time. The ink dries slowly here…"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            {/* Metadata (Location, Tags, Visibility) */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
              <input
                style={{
                  flex: 1, padding: '8px 12px', background: selectedTemplate.isDark ? '#2c2538' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  borderRadius: '3px', fontSize: '13px'
                }}
                placeholder="Location (e.g. Hyderabad, Window seat)..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <input
                style={{
                  flex: 1, padding: '8px 12px', background: selectedTemplate.isDark ? '#2c2538' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  borderRadius: '3px', fontSize: '13px'
                }}
                placeholder="Tags (comma separated)..."
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
              <select
                style={{
                  padding: '8px 12px', background: selectedTemplate.isDark ? '#2c2538' : '#fffaf0',
                  color: 'inherit', border: `1px solid ${selectedTemplate.borderColor}`,
                  borderRadius: '3px', fontSize: '12px'
                }}
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
              >
                <option value="private">Private 🔒 (Only you)</option>
                <option value="unlisted">Unlisted 🔗 (Direct link)</option>
                <option value="public">Public 🌐 (Enter Library)</option>
              </select>
            </div>

            {/* Footer with Autosave State & Action */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)' }}>
                {autosaveState}
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn-outline" onClick={() => setActiveModal(false)}>CANCEL</button>
                <button className="btn-solid" onClick={handleSaveEntry}>KEEP PAGE</button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
