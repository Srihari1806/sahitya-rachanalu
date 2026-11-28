import React, { useEffect, useRef, useState } from 'react';
import { loadImageSlots, saveImageSlot, fileToDownscaledDataUrl } from '../lib/storage.js';

const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'];

/**
 * Lightweight stand-in for the design tool's <image-slot> web component:
 * click or drag-drop a photo, it previews immediately and persists to
 * localStorage under `id` so it survives a reload — no backend required.
 */
export default function ImageSlot({ id, placeholder = 'Drop an image', style, borderRadius }) {
  const [url, setUrl] = useState(() => loadImageSlots()[id] || null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    setUrl(loadImageSlots()[id] || null);
  }, [id]);

  async function ingest(file) {
    setError('');
    if (!file || ACCEPT.indexOf(file.type) < 0) {
      setError('Drop a PNG, JPEG, WebP, AVIF or GIF image.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    try {
      const dataUrl = await fileToDownscaledDataUrl(file);
      saveImageSlot(id, dataUrl);
      setUrl(dataUrl);
    } catch {
      setError('Could not read that image.');
      setTimeout(() => setError(''), 3000);
    }
  }

  function clearSlot(e) {
    e.stopPropagation();
    saveImageSlot(id, null);
    setUrl(null);
  }

  return (
    <div
      className={'image-slot' + (dragOver ? ' drag-over' : '')}
      style={{ ...style, borderRadius }}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) ingest(f);
      }}
    >
      {url ? (
        <>
          <img src={url} alt="" />
          <button className="slot-clear" onClick={clearSlot} title="Remove image">clear</button>
        </>
      ) : (
        <div className="placeholder">{error || placeholder}<br />or browse files</div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT.join(',')}
        hidden
        onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) ingest(f); e.target.value = ''; }}
      />
    </div>
  );
}
