/**
 * BKSP Shooting - Google Sheet + Drive sync backend (Google Apps Script)
 *
 * 1) Put this code in the Google Sheet:  Extensions > Apps Script
 * 2) Change SECRET_KEY below to your own long password
 * 3) Run the function  setup  once (authorize when asked)
 * 4) Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone
 */

const SECRET_KEY = 'CHANGE-THIS-TO-A-LONG-SECRET';
const PHOTO_FOLDER_NAME = 'BKSP Shooting Photos';

const COLLECTIONS = ['students', 'coaches', 'competitions', 'scores', 'groupings', 'trainingRecords', 'attendance', 'activities', 'schedules', 'holidays'];
const TAB = {
  students: 'Students',
  coaches: 'Coaches',
  competitions: 'Competitions',
  scores: 'Scores',
  groupings: 'Groupings',
  trainingRecords: 'TrainingRecords',
  attendance: 'Attendance',
  activities: 'Activities',
  schedules: 'Schedules',
  holidays: 'Holidays'
};

function setup() {
  SpreadsheetApp.getActiveSpreadsheet();
  getFolder_();
  CacheService.getScriptCache().put('setup', '1', 10);
  Logger.log('OK - authorized. Now deploy as Web app.');
}

function doGet() {
  return ContentService.createTextOutput('BKSP Shooting sync is running.');
}

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    if (!SECRET_KEY || req.key !== SECRET_KEY) return out_({ ok: false, error: 'Wrong key' });
    if (req.action === 'pull') return out_(pull_(req));
    if (req.action === 'push') return out_(push_(req));
    return out_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getVersion_() {
  return Number(PropertiesService.getScriptProperties().getProperty('version') || 0);
}

function pull_(req) {
  const ver = getVersion_();
  if (ver === 0) return { ok: true, version: 0, data: null };
  if (Number(req.since) === ver) return { ok: true, unchanged: true, version: ver };
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const data = {};
  COLLECTIONS.forEach(function (k) { data[k] = readTab_(ss, TAB[k]); });
  data.clubSettings = readTab_(ss, 'Settings')[0] || {};
  data.students.forEach(function (s) {
    if (typeof s.photo === 'string' && s.photo.indexOf('drive:') === 0) {
      s.photo = photoToDataUrl_(s.photo.slice(6));
    }
  });
  return { ok: true, version: ver, data: data };
}

function push_(req) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const ver = getVersion_();
    if (!req.force && Number(req.baseVersion) !== ver) return { ok: true, conflict: true, version: ver };
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const d = req.data || {};

    // photos -> Drive files
    const oldPhoto = {};
    readTab_(ss, 'Students').forEach(function (s) { oldPhoto[s.id] = s.photo || ''; });
    const present = {};
    const students = (d.students || []).map(function (s) {
      present[s.id] = true;
      const o = {};
      Object.keys(s).forEach(function (k) { o[k] = s[k]; });
      o.photo = resolvePhoto_(s, oldPhoto[s.id]);
      return o;
    });
    Object.keys(oldPhoto).forEach(function (id) {
      if (!present[id]) trashPhoto_(oldPhoto[id]);
    });

    writeTab_(ss, TAB.students, students);
    COLLECTIONS.forEach(function (k) {
      if (k !== 'students') writeTab_(ss, TAB[k], d[k] || []);
    });
    writeTab_(ss, 'Settings', [d.clubSettings || {}]);

    const next = ver + 1;
    PropertiesService.getScriptProperties().setProperty('version', String(next));
    return { ok: true, version: next };
  } finally {
    lock.releaseLock();
  }
}

// ---------- photos ----------
function getFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('photoFolderId');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (e) { /* recreate */ }
  }
  const f = DriveApp.createFolder(PHOTO_FOLDER_NAME);
  props.setProperty('photoFolderId', f.getId());
  return f;
}

function trashPhoto_(ref) {
  if (typeof ref === 'string' && ref.indexOf('drive:') === 0) {
    try { DriveApp.getFileById(ref.slice(6)).setTrashed(true); } catch (e) { /* already gone */ }
  }
}

function resolvePhoto_(s, old) {
  const p = s.photo;
  if (p === 'keep') return old || '';
  if (!p) { trashPhoto_(old); return ''; }
  if (typeof p === 'string' && p.indexOf('drive:') === 0) return p;
  const m = String(p).match(/^data:(.+?);base64,(.*)$/);
  if (!m) return old || '';
  trashPhoto_(old);
  const mime = m[1];
  const ext = mime.indexOf('png') >= 0 ? 'png' : 'jpg';
  const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), mime, 'photo_' + s.id + '.' + ext);
  const file = getFolder_().createFile(blob);
  return 'drive:' + file.getId();
}

function photoToDataUrl_(id) {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('p_' + id);
  if (hit) return hit;
  try {
    const b = DriveApp.getFileById(id).getBlob();
    const url = 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
    if (url.length < 95000) cache.put('p_' + id, url, 21600);
    return url;
  } catch (e) {
    return '';
  }
}

// ---------- sheet tabs ----------
// Every tab: readable columns + a hidden last column "_json" (the app reads only _json).
function readTab_(ss, name) {
  const sh = ss.getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const col = header.indexOf('_json');
  if (col < 0) return [];
  const vals = sh.getRange(2, col + 1, sh.getLastRow() - 1, 1).getValues();
  const rows = [];
  vals.forEach(function (r) {
    if (r[0]) {
      try { rows.push(JSON.parse(r[0])); } catch (e) { /* skip bad row */ }
    }
  });
  return rows;
}

function writeTab_(ss, name, rows) {
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  const cols = [];
  rows.forEach(function (r) {
    Object.keys(r).forEach(function (k) {
      if (k !== 'photo' && cols.indexOf(k) < 0) cols.push(k);
    });
  });
  const header = cols.concat(['_json']);
  sh.getRange(1, 1, 1, header.length).setValues([header])
    .setFontWeight('bold').setBackground('#0F172A').setFontColor('#FFFFFF');
  if (rows.length) {
    const isText = cols.map(function (k) {
      return rows.some(function (r) { return typeof r[k] === 'string'; });
    });
    const table = rows.map(function (r) {
      const line = cols.map(function (k, i) {
        const v = r[k];
        if (v === undefined || v === null) return '';
        if (typeof v === 'object') return JSON.stringify(v);
        return isText[i] ? String(v) : v;
      });
      line.push(JSON.stringify(r));
      return line;
    });
    isText.forEach(function (t, i) {
      if (t) sh.getRange(2, i + 1, table.length, 1).setNumberFormat('@');
    });
    sh.getRange(2, 1, table.length, header.length).setValues(table);
  }
  sh.setFrozenRows(1);
  sh.hideColumns(header.length);
}

