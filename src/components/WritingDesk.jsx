import React from 'react';

/**
 * Shared textarea + save/seal button used by the Midnight Café, Time Capsule
 * and Post Office rooms — their write/save-to-shelf flow is otherwise
 * identical in the source design (`saveCafe`/`sealCapsule`/`sealPost` all
 * funnel through the same `addToShelf`).
 */
export default function WritingDesk({
  value,
  onChange,
  placeholder,
  buttonLabel,
  onSubmit,
  savedMsg,
  textareaStyle,
  buttonClassName = 'btn-solid-sm',
  children
}) {
  return (
    <>
      <textarea
        className="writing-textarea"
        style={textareaStyle}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
      />
      {children}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
        <button className={buttonClassName} onClick={onSubmit}>{buttonLabel}</button>
        <span className="saved-msg">{savedMsg}</span>
      </div>
    </>
  );
}
