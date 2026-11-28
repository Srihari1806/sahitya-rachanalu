const HOUSE_KEY = 'sr-house';
const SLOTS_KEY = 'sr-image-slots';

export function loadHouse() {
  try {
    return JSON.parse(localStorage.getItem(HOUSE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveHouse(partial) {
  try {
    localStorage.setItem(HOUSE_KEY, JSON.stringify(partial));
  } catch {
    /* storage unavailable — degrade silently, same as the original prototype */
  }
}

export function loadImageSlots() {
  try {
    return JSON.parse(localStorage.getItem(SLOTS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveImageSlot(id, dataUrl) {
  const slots = loadImageSlots();
  if (dataUrl) slots[id] = dataUrl;
  else delete slots[id];
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
  } catch {
    /* quota exceeded or storage unavailable — image just won't persist */
  }
}

const MAX_DIM = 1000;

export function fileToDownscaledDataUrl(file, maxDim = MAX_DIM) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      img.onerror = () => reject(new Error('Could not read that image.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
