import React from 'react';

const REGIONS = [
  { title: 'Coastal Andhra', items: ['the harbour novel', 'characters who stayed', 'salt-air memories'] },
  { title: 'Hyderabad', items: ['poems from the old city', 'café stories', 'the last local'] },
  { title: 'Godavari Banks', items: ["ferry-crossing letters", "grandmother's serials", 'monsoon chapters'] }
];

export default function StoryAtlas() {
  return (
    <div className="room-page" data-screen-label="Story Atlas">
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="room-eyebrow">ROOM 12</div>
        <h2 className="room-title">The Story Atlas</h2>
        <div className="room-telugu">కథల పటం</div>
        <p className="room-desc">No folders here — stories live on the map where they happened.</p>

        <div className="atlas-board">
          <div className="atlas-compass">N</div>
          <div className="atlas-row">
            {REGIONS.map((r) => (
              <div className="atlas-card" key={r.title}>
                <div className="atlas-card-title">{r.title}</div>
                <pre className="atlas-pre">{'│\n├── ' + r.items[0] + '\n├── ' + r.items[1] + '\n└── ' + r.items[2]}</pre>
              </div>
            ))}
          </div>
          <p className="atlas-footnote">pin your own places once your stories move in.</p>
        </div>
      </div>
    </div>
  );
}
