// Google Sheet + Drive sync helpers (talks to the Apps Script web app in /apps-script/Code.gs)

const META_KEY = 'bksp_sync_meta_v1';
const COLLECTIONS = ['students', 'coaches', 'competitions', 'scores', 'groupings', 'trainingRecords', 'attendance', 'activities', 'schedules', 'holidays'];

export const hashStr = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return `${h}:${s.length}`;
};

export const loadSyncMeta = () => {
  try { return JSON.parse(window.localStorage.getItem(META_KEY)) || {}; } catch (e) { return {}; }
};
export const saveSyncMeta = (m) => {
  try { window.localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ }
};

// Settings that stay on each device and never go to the Sheet
export const pickSynced = (cs) => {
  const { sheetsUrl, syncKey, persistLocal, ...rest } = cs || {};
  return rest;
};

export const hasRecords = (d) => COLLECTIONS.some((k) => (d?.[k] || []).length > 0);

// id -> hash of the photo already stored in Drive (so unchanged photos are not re-uploaded)
const sentPhotos = new Map();

const compressPhoto = (dataUrl) =>
  new Promise((resolve) => {
    if (!dataUrl || !String(dataUrl).startsWith('data:image')) return resolve(dataUrl);
    const img = new Image();
    img.onload = () => {
      const max = 360;
      const sc = Math.min(1, max / Math.max(img.width, img.height));
      if (sc === 1 && dataUrl.length < 60000) return resolve(dataUrl);
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * sc));
      c.height = Math.max(1, Math.round(img.height * sc));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });

const call = async (url, body) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    redirect: 'follow'
  });
  const text = await res.text();
  let j;
  try { j = JSON.parse(text); } catch (e) { throw new Error('Bad response - check the Web App URL and that it is deployed for "Anyone".'); }
  if (!j.ok) throw new Error(j.error || 'Sync failed');
  return j;
};

export async function syncPull(url, key, since) {
  const r = await call(url, { action: 'pull', key, since });
  if (r.data) {
    sentPhotos.clear();
    (r.data.students || []).forEach((s) => {
      if (s.photo && String(s.photo).startsWith('data:')) sentPhotos.set(s.id, hashStr(s.photo));
    });
  }
  return r;
}

export async function syncPush(url, key, data, baseVersion, force) {
  const full = !!force || !baseVersion;
  const hashes = {};
  const students = [];
  for (const s of data.students || []) {
    const o = { ...s };
    if (o.photo && String(o.photo).startsWith('data:')) {
      const h = hashStr(o.photo);
      hashes[s.id] = h;
      o.photo = !full && sentPhotos.get(s.id) === h ? 'keep' : await compressPhoto(o.photo);
    }
    students.push(o);
  }
  const res = await call(url, { action: 'push', key, baseVersion, force: !!force, data: { ...data, students } });
  if (!res.conflict) {
    sentPhotos.clear();
    Object.entries(hashes).forEach(([id, h]) => sentPhotos.set(id, h));
  }
  return res;
}
