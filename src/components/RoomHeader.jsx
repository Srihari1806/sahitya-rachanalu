import React from 'react';

export default function RoomHeader({ num, title, telugu, desc, eyebrowColor, titleColor, teluguColor, descColor }) {
  return (
    <div>
      <div className="room-eyebrow" style={eyebrowColor ? { color: eyebrowColor } : undefined}>{num}</div>
      <h2 className="room-title" style={titleColor ? { color: titleColor } : undefined}>{title}</h2>
      <div className="room-telugu" style={teluguColor ? { color: teluguColor } : undefined}>{telugu}</div>
      <p className="room-desc" style={descColor ? { color: descColor } : undefined}>{desc}</p>
    </div>
  );
}
