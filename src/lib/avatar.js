const emojiCache = new Map();

// Renders an emoji glyph into a circular 64x64 data URL, used as the default
// café-wall avatar before someone uploads their own photo.
export function emojiAvatarDataUrl(emoji) {
  if (emojiCache.has(emoji)) return emojiCache.get(emoji);
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  ctx.font = '46px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 32, 37);
  const url = c.toDataURL();
  emojiCache.set(emoji, url);
  return url;
}

// Turns an uploaded photo into a small pixelated, circular "emoji face" —
// cropped square, color-quantized, masked to a circle. Matches the source
// design's onAvatarFile pipeline.
export function photoToAvatarDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('Could not read that image.'));
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d');
      const sq = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - sq) / 2, (img.height - sq) / 2, sq, sq, 0, 0, 64, 64);
      const d = ctx.getImageData(0, 0, 64, 64);
      for (let i = 0; i < d.data.length; i += 4) {
        d.data[i] = Math.round(d.data[i] / 51) * 51;
        d.data[i + 1] = Math.round(d.data[i + 1] / 51) * 51;
        d.data[i + 2] = Math.round(d.data[i + 2] / 51) * 51;
      }
      ctx.putImageData(d, 0, 0);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.arc(32, 32, 31, 0, Math.PI * 2);
      ctx.fill();
      resolve(c.toDataURL());
    };
    img.src = URL.createObjectURL(file);
  });
}
