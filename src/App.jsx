import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  CalendarDays,
  LayoutDashboard,
  Target,
  Users,
  UserCheck,
  Trophy,
  ClipboardList,
  Layers,
  CalendarCheck,
  FileBarChart2,
  Settings,
  Menu,
  X,
  Plus,
  Search,
  Trash2,
  Edit3,
  Eye,
  ArrowLeft,
  Globe,
  Printer,
  FileText,
  FileSpreadsheet,
  Filter,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Database,
  Upload,
  Award,
  Activity
} from 'lucide-react';
import { hashStr, loadSyncMeta, saveSyncMeta, pickSynced, hasRecords, syncPull, syncPush } from './sync';

// ============================================================================
// Localization Dictionary (English & Bangla)
// ============================================================================
const TRANSLATIONS = {
  en: {
    appName: 'BKSP Shooting Sports Management',
    appShort: 'BKSP Shooting',
    dashboard: 'Dashboard',
    events: 'Shooting Events',
    students: 'Students',
    coaches: 'Coaches',
    competitions: 'Competitions',
    grouping: 'Practice Grouping',
    training: 'Training Records',
    attendance: 'Attendance',
    reports: 'Reports',
    settings: 'Club Settings',
    totalStudents: 'Total Students',
    totalCoaches: 'Total Coaches',
    totalCompetitions: 'Total Competitions',
    avgPerformance: 'Average Performance',
    recentActivities: 'Recent Activities',
    recentResults: 'Recent Competition Results',
    performanceChart: 'Performance Trend',
    airPistol10m: '10m Air Pistol',
    pistol25m: '25m Pistol',
    viewStudents: 'View Students',
    addStudent: 'Add Student',
    editStudent: 'Edit Student',
    addCoach: 'Add Coach',
    addScore: 'Add Score',
    editScore: 'Edit Score',
    addGrouping: 'Add Grouping',
    addTraining: 'Add Training Record',
    addCompetition: 'Add Competition',
    studentName: 'Student Name',
    profilePhoto: 'Profile Photo (Upload or URL)',
    admissionDate: 'Admission Date',
    dob: 'Date of Birth',
    passportNo: 'Passport Number',
    cadetNo: 'Cadet Number',
    gender: 'Gender',
    currentClass: 'Current Class',
    shootingEvent: 'Shooting Event',
    allEvents: 'All Events',
    searchStudents: 'Search by name, cadet, or passport...',
    backToStudents: 'Back to Students',
    bkspScore: 'BKSP Competition Score',
    federationScore: 'Federation Competition Score',
    practiceScore: 'Practice Score',
    groupingScore: 'Practice Grouping Score',
    date: 'Date',
    competitionName: 'Competition / Session Name',
    series: 'Series',
    total: 'Total',
    actions: 'Actions',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    noData: 'No records available yet.',
    noActivities: 'No recent activities recorded yet.',
    noResults: 'No competition results yet.',
    noScores: 'No score entries for this selection yet.',
    fromDate: 'From Date',
    toDate: 'To Date',
    allCategories: 'All Categories',
    resetFilter: 'Reset',
    printReport: 'Print Report',
    downloadPdf: 'Download PDF',
    exportExcel: 'Export Excel',
    competitionReportTitle: 'Competition Report Generator',
    competitionReportDesc: 'Enter competition name and/or date to gather all students\' scores and rankings.',
    competitionDate: 'Competition Date',
    rank: 'Rank',
    student: 'Student',
    dateRangeReportTitle: 'Date-Range Club Performance Report',
    masterExports: 'Master Tables Export (PDF & Excel)',
    printBannerNote: 'Official BKSP Shooting Sports Management Report',
    sheetsUrlLabel: 'Google Sheets Web App URL',
    sheetsUrlHint: 'Paste your deployed Apps Script Web App URL for future sync.',
    localSaveLabel: 'Enable Browser LocalStorage Persistence',
    localSaveHint: 'Keeps all data in this browser after reload. Take a Backup regularly (see below).',
    clubNameLabel: 'Club Name',
    saveSettings: 'Save Settings',
    present: 'Present',
    absent: 'Absent',
    late: 'Late',
    markAttendance: 'Mark Attendance',
    coachName: 'Coach Name',
    specialty: 'Specialty',
    phone: 'Phone',
    email: 'Email',
    groupName: 'Group Name',
    targetScore: 'Target Score',
    coachNotes: 'Coach Notes',
    sessionType: 'Session Type',
    roundsFired: 'Rounds Fired',
    remarks: 'Remarks',
    venue: 'Venue',
    freshStart: 'Fresh Start (0 Records)'
  },
  bn: {
    appName: 'বিকেএসপি শ্যুটিং স্পোর্টস ম্যানেজমেন্ট',
    appShort: 'বিকেএসপি শ্যুটিং',
    dashboard: 'ড্যাশবোর্ড',
    events: 'শ্যুটিং ইভেন্টস',
    students: 'শিক্ষার্থী',
    coaches: 'কোচবৃন্দ',
    competitions: 'প্রতিযোগিতা',
    grouping: 'প্র্যাকটিস গ্রুপিং',
    training: 'ট্রেনিং রেকর্ড',
    attendance: 'হাজিরা',
    reports: 'রিপোর্টস',
    settings: 'ক্লাব সেটিংস',
    totalStudents: 'মোট শিক্ষার্থী',
    totalCoaches: 'মোট কোচ',
    totalCompetitions: 'মোট প্রতিযোগিতা',
    avgPerformance: 'গড় পারফরম্যান্স',
    recentActivities: 'সাম্প্রতিক কার্যক্রম',
    recentResults: 'সাম্প্রতিক প্রতিযোগিতার ফলাফল',
    performanceChart: 'পারফরম্যান্স গ্রাফ',
    airPistol10m: '১০ মিটার এয়ার পিস্তল',
    pistol25m: '২৫ মিটার পিস্তল',
    viewStudents: 'শিক্ষার্থী দেখুন',
    addStudent: 'শিক্ষার্থী যোগ করুন',
    editStudent: 'শিক্ষার্থী সম্পাদনা',
    addCoach: 'কোচ যোগ করুন',
    addScore: 'স্কোর যোগ করুন',
    editScore: 'স্কোর সম্পাদনা',
    addGrouping: 'গ্রুপিং যোগ করুন',
    addTraining: 'ট্রেনিং রেকর্ড যোগ করুন',
    addCompetition: 'প্রতিযোগিতা যোগ করুন',
    studentName: 'শিক্ষার্থীর নাম',
    profilePhoto: 'প্রোফাইল ছবি (আপলোড বা লিংক)',
    admissionDate: 'ভর্তির তারিখ',
    dob: 'জন্ম তারিখ',
    passportNo: 'পাসপোর্ট নম্বর',
    cadetNo: 'ক্যাডেট নম্বর',
    gender: 'লিঙ্গ',
    currentClass: 'বর্তমান শ্রেণি',
    shootingEvent: 'শ্যুটিং ইভেন্ট',
    allEvents: 'সকল ইভেন্ট',
    searchStudents: 'নাম, ক্যাডেট বা পাসপোর্ট দিয়ে খুঁজুন...',
    backToStudents: 'শিক্ষার্থী তালিকায় ফিরুন',
    bkspScore: 'বিকেএসপি প্রতিযোগিতা স্কোর',
    federationScore: 'ফেডারেশন প্রতিযোগিতা স্কোর',
    practiceScore: 'প্র্যাকটিস স্কোর',
    groupingScore: 'প্র্যাকটিস গ্রুপিং স্কোর',
    date: 'তারিখ',
    competitionName: 'প্রতিযোগিতা / সেশনের নাম',
    series: 'সিরিজ',
    total: 'মোট',
    actions: 'অ্যাকশন',
    save: 'সংরক্ষণ করুন',
    cancel: 'বাতিল',
    delete: 'মুছুন',
    noData: 'এখনো কোনো রেকর্ড যুক্ত করা হয়নি।',
    noActivities: 'এখনো কোনো সাম্প্রতিক কার্যক্রম নেই।',
    noResults: 'এখনো কোনো প্রতিযোগিতার ফলাফল নেই।',
    noScores: 'এই ফিল্টারে কোনো স্কোর রেকর্ড নেই।',
    fromDate: 'শুরুর তারিখ',
    toDate: 'শেষ তারিখ',
    allCategories: 'সকল ক্যাটাগরি',
    resetFilter: 'রিসেট',
    printReport: 'রিপোর্ট প্রিন্ট',
    downloadPdf: 'PDF ডাউনলোড',
    exportExcel: 'Excel ডাউনলোড',
    competitionReportTitle: 'কম্পিটিশন রিপোর্ট জেনারেটর',
    competitionReportDesc: 'প্রতিযোগিতার নাম ও তারিখ দিলে সবার স্কোর এবং অবস্থান একসাথে চলে আসবে।',
    competitionDate: 'প্রতিযোগিতার তারিখ',
    rank: 'অবস্থান',
    student: 'শিক্ষার্থী',
    dateRangeReportTitle: 'তারিখ অনুযায়ী ক্লাব পারফরম্যান্স রিপোর্ট',
    masterExports: 'সকল টেবিল এক্সপোর্ট (PDF ও Excel)',
    printBannerNote: 'বিকেএসপি শ্যুটিং স্পোর্টস ম্যানেজমেন্ট — অফিসিয়াল রিপোর্ট',
    sheetsUrlLabel: 'Google Sheets Web App URL',
    sheetsUrlHint: 'ভবিষ্যতে সিঙ্কের জন্য Apps Script Web App লিংক এখানে দিন।',
    localSaveLabel: 'ব্রাউজার LocalStorage সেভ চালু রাখুন',
    localSaveHint: 'রিলোড করলেও ডাটা এই ব্রাউজারে সংরক্ষিত থাকবে। নিয়মিত ব্যাকআপ নিন (নিচে দেখুন)।',
    clubNameLabel: 'ক্লাবের নাম',
    saveSettings: 'সেটিংস সংরক্ষণ',
    present: 'উপস্থিত',
    absent: 'অনুপস্থিত',
    late: 'বিলম্বিত',
    markAttendance: 'হাজিরা দিন',
    coachName: 'কোচের নাম',
    specialty: 'বিশেষত্ব',
    phone: 'ফোন নম্বর',
    email: 'ইমেইল',
    groupName: 'গ্রুপের নাম',
    targetScore: 'টার্গেট স্কোর',
    coachNotes: 'কোচের মন্তব্য',
    sessionType: 'সেশনের ধরন',
    roundsFired: 'ফায়ার্ড রাউন্ড',
    remarks: 'মন্তব্য',
    venue: 'ভেন্যু',
    freshStart: 'ফ্রেশ স্টার্ট (০ রেকর্ড)'
  }
};

const STORAGE_KEY = 'bksp_shooting_mgmt_v1';

// ============================================================================
// Safe Export Helpers (Excel UTF-8 BOM & Printable PDF Window)
// ============================================================================
const downloadExcelFile = (filename, headers, rows, title = '') => {
  try {
    const bom = '\uFEFF';
    const titleRow = title
      ? `<tr><th colspan="${headers.length}" style="font-size:15px;text-align:left;padding:8px;">${escapeHtml(title)}</th></tr>`
      : '';
    const headerHtml = `<tr>${headers
      .map((h) => `<th style="background:#0F172A;color:#FFFFFF;padding:6px;border:1px solid #CBD5E1;">${escapeHtml(h)}</th>`)
      .join('')}</tr>`;
    const bodyHtml = rows
      .map(
        (r) =>
          `<tr>${r
            .map((cell) => `<td style="padding:5px;border:1px solid #CBD5E1;">${escapeHtml(cell ?? '')}</td>`)
            .join('')}</tr>`
      )
      .join('');

    const html = `${bom}<html><head><meta charset="UTF-8" /></head><body><table>${titleRow}${headerHtml}${bodyHtml}</table></body></html>`;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename.endsWith('.xls') ? filename : `${filename}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Excel export error:', err);
  }
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

let showPrintOverlay = null;
let printOrg = ['Bangladesh Krira Shikkha Protishtan (BKSP)', 'Shooting Department'];

const openPrintablePdfView = (title, subtitle, headers, rows) => {
  try {
    let printWin = null;
    try { printWin = window.open('', '_blank', 'width=900,height=700'); } catch (e) { printWin = null; }
    if (!printWin) {
      if (showPrintOverlay) showPrintOverlay({ title, subtitle, headers, rows });
      else window.print();
      return;
    }
    const thHtml = headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
    const trHtml = rows.length
      ? rows
          .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c ?? '').replace(/\n/g, '<br>')}</td>`).join('')}</tr>`)
          .join('')
      : `<tr><td colspan="${headers.length}" style="text-align:center;color:#64748B;padding:18px;">No records available</td></tr>`;

    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>${escapeHtml(title)}</title>
          <style>
            @page { size: A4 portrait; margin: 12mm; }
            * { color: #000 !important; background: #fff !important; }
            body { font-family: system-ui, -apple-system, 'Noto Sans Bengali', sans-serif; margin: 0; padding: 0; }
            h1 { margin: 6px 0 4px; font-size: 22px; font-weight: 800; text-align: center; }
            .org { text-align: center; border-bottom: 3px double #000; padding-bottom: 8px; margin-bottom: 8px; }
            .org .o1 { font-size: 19px; font-weight: 800; }
            .org .o2 { font-size: 14px; font-weight: 600; margin-top: 2px; }
            p { margin: 0 0 14px; font-size: 12px; text-align: center; }
            table { width: 100%; border-collapse: collapse; font-size: 11px; }
            thead { display: table-header-group; }
            tr { page-break-inside: avoid; }
            th { text-align: center; padding: 7px 6px; border: 1.5px solid #000; font-weight: 800; }
            td { padding: 6px; border: 1px solid #000; }
            table { margin: 0 auto; }
            @media screen { body { padding: 16px; width: 186mm; max-width: 100%; margin: 0 auto; } }
            @media print { body { width: 100%; } .no-print { display: none !important; } }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom:14px;">
            <button onclick="window.print()" style="padding:8px 14px;background:#0F172A;color:#fff;border:1px solid #000;border-radius:6px;cursor:pointer;font-weight:700;">Print / Save as PDF</button>
          </div>
          <div class="org"><div class="o1">${escapeHtml(printOrg[0])}</div>${printOrg[1] ? `<div class="o2">${escapeHtml(printOrg[1])}</div>` : ''}</div>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(subtitle)}</p>
          <table><thead><tr>${thHtml}</tr></thead><tbody>${trHtml}</tbody></table>
        </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
  } catch (err) {
    console.error('PDF export error:', err);
    if (showPrintOverlay) showPrintOverlay({ title, subtitle, headers, rows });
    else window.print();
  }
};

const getInitials = (name = '') =>
  String(name)
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'ST';

// ============================================================================
// Responsive Inline SVG Charts (Zero External Dependencies)
// ============================================================================
const GRAPH_COLORS = { bksp: '#2563EB', federation: '#DC2626', practice: '#16A34A', grouping: '#D97706' };

const buildGraphSvg = ({ title, subtitle, series, dates, forExport }) => {
  const vals = series.flatMap((x) => x.points.map((p) => p.value));
  if (!vals.length || !dates.length) return '';
  const n = dates.length;
  const dashOf = (i) => (forExport ? ['', '10 6', '3 5', '14 5 3 5'][i % 4] : '');
  const col = (x0) => (forExport ? '#000' : x0.color);
  const marker = (i, x, y, c) => {
    const sh = forExport ? ['circle', 'square', 'tri', 'diamond'][i % 4] : 'circle';
    if (sh === 'square') return `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
    if (sh === 'tri') return `<polygon points="${x},${y - 7} ${x - 6.5},${y + 5} ${x + 6.5},${y + 5}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
    if (sh === 'diamond') return `<polygon points="${x},${y - 7} ${x + 7},${y} ${x},${y + 7} ${x - 7},${y}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
    return `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`;
  };
  const lab = (k) => { const [d, c] = String(k).split('#'); return Number(c) > 1 ? `${d} (${Number(c)})` : d; };
  const W = forExport ? Math.max(1100, n * 70 + 200) : Math.max(520, n * 56 + 150);
  const headH = forExport ? 150 : 0, total = headH + (forExport ? 520 : 380);
  const padL = 90, padR = 40, padT = headH + 60, padB = 110;
  const plotW = W - padL - padR, plotH = total - padT - padB;
  const rawLo = Math.min(...vals) - 5, rawHi = Math.max(...vals) + 5;
  const step = [5, 10, 20, 25, 50, 100].find((st) => (rawHi - rawLo) / st <= 6) || 100;
  const lo = Math.max(0, Math.floor(rawLo / step) * step);
  let hi = Math.ceil(rawHi / step) * step;
  if (hi - lo < step) hi = lo + step;
  const nTicks = Math.round((hi - lo) / step);
  const X = (i) => (dates.length === 1 ? padL + plotW / 2 : padL + 45 + (i / (dates.length - 1)) * (plotW - 90));
  const Y = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  let g = '';
  for (let k = 0; k <= nTicks; k++) {
    const v = lo + step * k, y = Y(v);
    g += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0"/><text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="13" fill="#475569">${Math.round(v * 10) / 10}</text>`;
  }
  dates.forEach((d, i) => {
    const x = X(i);
    g += `<line x1="${x}" y1="${padT + plotH}" x2="${x}" y2="${padT + plotH + 6}" stroke="#94A3B8"/><text transform="translate(${x},${padT + plotH + 20}) rotate(-40)" text-anchor="end" font-size="12" fill="#334155">${escapeHtml(lab(d))}</text>`;
  });
  series.forEach((x0, si) => {
    const pts = x0.points.map((p) => ({ x: X(dates.indexOf(p.key || p.date)), y: Y(p.value), v: p.value }));
    if (pts.length > 1) g += `<polyline fill="none" stroke="${col(x0)}" stroke-width="3" stroke-linejoin="round" ${dashOf(si) ? `stroke-dasharray="${dashOf(si)}"` : ''} points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}"/>`;
    pts.forEach((p) => {
      g += `${marker(si, p.x, p.y, col(x0))}<text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" stroke="#fff" stroke-width="4">${p.v}</text><text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${col(x0)}">${p.v}</text>`;
    });
  });
  let lx = padL;
  series.forEach((x0, si) => {
    g += `<line x1="${lx}" y1="${padT - 31}" x2="${lx + 30}" y2="${padT - 31}" stroke="${col(x0)}" stroke-width="3" ${dashOf(si) ? `stroke-dasharray="${dashOf(si)}"` : ''}/>${marker(si, lx + 15, padT - 31, col(x0))}<text x="${lx + 38}" y="${padT - 26}" font-size="14" fill="#0F172A">${escapeHtml(x0.name)}</text>`;
    lx += 64 + String(x0.name).length * 8.5;
  });
  const head = forExport
    ? `<text x="${W / 2}" y="38" text-anchor="middle" font-size="26" font-weight="800" fill="#0F172A">${escapeHtml(printOrg[0])}</text><text x="${W / 2}" y="66" text-anchor="middle" font-size="18" font-weight="600" fill="#334155">${escapeHtml(printOrg[1])}</text><line x1="${padL}" y1="80" x2="${W - padR}" y2="80" stroke="#0F172A" stroke-width="3"/><text x="${W / 2}" y="115" text-anchor="middle" font-size="24" font-weight="800" fill="#0F172A">${escapeHtml(title)}</text><text x="${W / 2}" y="140" text-anchor="middle" font-size="14" fill="#475569">${escapeHtml(subtitle)}</text>`
    : '';
  const size = forExport ? `width="${W}" height="${total}"` : `style="width:100%;min-width:${Math.max(360, Math.round(W * 0.75))}px;height:auto"`;
  const bwFix = (str) => (forExport ? str.replace(/#(0F172A|334155|475569|64748B|94A3B8)/gi, '#000').replace(/#E2E8F0/gi, '#999') : str);
  return bwFix(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${total}" ${size} font-family="Arial, 'Noto Sans Bengali', sans-serif"><rect width="${W}" height="${total}" fill="#FFFFFF"/>${head}${g}<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#94A3B8"/><line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#94A3B8"/></svg>`);
};

const r1 = (n) => Math.round(n * 10) / 10;
const clampS = (v) => r1(Math.min(100, Math.max(0, Number(v) || 0)));

function SvgLineChart({ data = [], height = 240 }) {
  if (!data.length) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-xl">
        No chart data yet
      </div>
    );
  }

  const width = 680;
  const padL = 46;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(600, ...data.map((d) => Number(d.value) || 0));

  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? padL + plotW / 2
        : padL + (i / (data.length - 1)) * plotW;
    const y = padT + plotH - ((Number(d.value) || 0) / maxVal) * plotH;
    return { x, y, label: d.label, value: d.value };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath =
    points.length > 1
      ? `M ${points[0].x},${padT + plotH} ` +
        points.map((p) => `L ${p.x},${p.y}`).join(' ') +
        ` L ${points[points.length - 1].x},${padT + plotH} Z`
      : '';

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
        const y = padT + plotH * (1 - t);
        const tick = Math.round(maxVal * t);
        return (
          <g key={idx}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748B">
              {tick}
            </text>
          </g>
        );
      })}
      {areaPath && <path d={areaPath} fill="#0EA5E9" fillOpacity="0.12" />}
      {points.length > 1 && (
        <polyline
          fill="none"
          stroke="#0F172A"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
      )}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4.5" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2" />
          <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A">
            {p.value}
          </text>
          <text x={p.x} y={height - 12} textAnchor="middle" fontSize="10" fill="#64748B">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SvgBarChart({ data = [], height = 240 }) {
  if (!data.length) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-xl">
        No chart data yet
      </div>
    );
  }

  const width = 680;
  const padL = 46;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(600, ...data.map((d) => Number(d.value) || 0));
  const slotW = plotW / data.length;
  const barW = Math.min(44, Math.max(16, slotW * 0.55));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
        const y = padT + plotH * (1 - t);
        const tick = Math.round(maxVal * t);
        return (
          <g key={idx}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748B">
              {tick}
            </text>
          </g>
        );
      })}
      {data.map((d, i) => {
        const val = Number(d.value) || 0;
        const barH = (val / maxVal) * plotH;
        const x = padL + i * slotW + (slotW - barW) / 2;
        const y = padT + plotH - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx="5" fill="#0F172A" />
            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A">
              {val}
            </text>
            <text x={x + barW / 2} y={height - 12} textAnchor="middle" fontSize="10" fill="#64748B">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ============================================================================
// Main Application
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Settings (persistence OFF by default for safe fresh preview)
  const [clubSettings, setClubSettings] = useState({
    clubName: 'BKSP Shooting Sports Club',
    sheetsUrl: '',
    syncKey: '',
    persistLocal: true
  });

  // Clean Empty State Collections (0 records on start)
  const [students, setStudents] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [scores, setScores] = useState([]);
  const [groupings, setGroupings] = useState([]);
  const [trainingRecords, setTrainingRecords] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [activities, setActivities] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [holidayForm, setHolidayForm] = useState({ date: '', name: '' });
  const [confirmDlg, setConfirmDlg] = useState(null);
  const [graphCat, setGraphCat] = useState('all');
  const [graphFrom, setGraphFrom] = useState('');
  const [graphTo, setGraphTo] = useState('');
  const [graphImg, setGraphImg] = useState(null);
  const [exportDlg, setExportDlg] = useState(null);
  const [printDoc, setPrintDoc] = useState(null);
  const askConfirm = (message, onYes) => setConfirmDlg({ message, onYes });
  useEffect(() => {
    printOrg = [clubSettings.printLine1 ?? 'Bangladesh Krira Shikkha Protishtan (BKSP)', clubSettings.printLine2 ?? 'Shooting Department'];
  }, [clubSettings.printLine1, clubSettings.printLine2]);
  const [repDate, setRepDate] = useState('');
  const [repName, setRepName] = useState('');
  const [repTitle, setRepTitle] = useState('');
  const [repSub, setRepSub] = useState('');
  useEffect(() => {
    showPrintOverlay = setPrintDoc;
    return () => { showPrintOverlay = null; };
  }, []);

  // Optional safe localStorage hydration when user enables persistence
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.clubSettings?.persistLocal) {
        setClubSettings(parsed.clubSettings);
        setStudents(parsed.students || []);
        setCoaches(parsed.coaches || []);
        setCompetitions(parsed.competitions || []);
        setScores(parsed.scores || []);
        setGroupings(parsed.groupings || []);
        setTrainingRecords(parsed.trainingRecords || []);
        setAttendance(parsed.attendance || []);
        setActivities(parsed.activities || []);
        setSchedules(parsed.schedules || []);
        setHolidays(parsed.holidays || []);
      }
    } catch (err) {
      console.warn('Storage hydration skipped:', err);
    }
  }, []);

  useEffect(() => {
    if (!clubSettings.persistLocal) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          clubSettings,
          students,
          coaches,
          competitions,
          scores,
          groupings,
          trainingRecords,
          attendance,
          activities,
          schedules,
          holidays
        })
      );
    } catch (err) {
      console.warn('Storage save skipped:', err);
    }
  }, [clubSettings, students, coaches, competitions, scores, groupings, trainingRecords, attendance, activities, schedules, holidays]);

  // ---- Google Sheet / Drive sync (Apps Script web app) ----
  const [syncInfo, setSyncInfo] = useState({ status: 'off', at: '', err: '' });
  const [syncTick, setSyncTick] = useState(0);
  const syncReady = useRef(false);
  const syncBusy = useRef(false);
  const syncPaused = useRef(false);
  const syncAdopt = useRef(null);
  const syncMeta = useRef(loadSyncMeta());
  const langRef = useRef(lang);
  langRef.current = lang;
  const syncOn = Boolean(clubSettings.sheetsUrl && clubSettings.syncKey);
  const syncData = { clubSettings: pickSynced(clubSettings), students, coaches, competitions, scores, groupings, trainingRecords, attendance, activities, schedules, holidays };
  const syncDataRef = useRef(syncData);
  syncDataRef.current = syncData;
  const syncCfg = useRef({});
  syncCfg.current = { url: clubSettings.sheetsUrl, key: clubSettings.syncKey };
  const sbn = () => langRef.current === 'bn';
  const stamp = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const setSyncMeta = (version, json) => {
    syncMeta.current = { version, hash: json === '' ? '' : hashStr(json) };
    saveSyncMeta(syncMeta.current);
  };

  const applyRemote = (d, version) => {
    syncAdopt.current = version;
    setStudents(d.students || []);
    setCoaches(d.coaches || []);
    setCompetitions(d.competitions || []);
    setScores(d.scores || []);
    setGroupings(d.groupings || []);
    setTrainingRecords(d.trainingRecords || []);
    setAttendance(d.attendance || []);
    setActivities(d.activities || []);
    setSchedules(d.schedules || []);
    setHolidays(d.holidays || []);
    setClubSettings((p) => ({ ...p, ...(d.clubSettings || {}), sheetsUrl: p.sheetsUrl, syncKey: p.syncKey, persistLocal: p.persistLocal }));
  };

  const runPush = async (force) => {
    const { url, key } = syncCfg.current;
    const snap = syncDataRef.current;
    const json = JSON.stringify(snap);
    const res = await syncPush(url, key, snap, syncMeta.current.version || 0, force);
    if (res.conflict) return 'conflict';
    setSyncMeta(res.version, json);
    return 'ok';
  };

  const resolveConflict = async (r) => {
    const bn = sbn();
    const take = window.confirm(
      bn
        ? '⚠ Sheet-এ নতুন ডেটা আছে, আবার এই ডিভাইসেও সেভ না হওয়া পরিবর্তন আছে।\n\nOK = Sheet-এর ডেটা নিন (এই ডিভাইসের সেভ না হওয়া পরিবর্তন বাদ যাবে)\nCancel = পরের প্রশ্নে যান'
        : 'Warning: the Sheet has newer data and this device also has unsaved changes.\n\nOK = take the Sheet data (unsaved changes on this device are dropped)\nCancel = go to the next question'
    );
    if (take) {
      applyRemote(r.data, r.version);
      return 'done';
    }
    const over = window.confirm(
      bn
        ? 'তাহলে কি এই ডিভাইসের ডেটা দিয়ে Sheet-এর ডেটা বদলে দেবেন?\n\nOK = হ্যাঁ, Sheet-এর ডেটা বদলে যাবে\nCancel = কিছু করবেন না, সিঙ্ক বন্ধ থাকবে'
        : 'Replace the Sheet data with the data on this device?\n\nOK = yes, the Sheet data will be replaced\nCancel = do nothing, sync stays paused'
    );
    if (over) {
      setSyncMeta(r.version, '');
      await runPush(true);
      return 'done';
    }
    syncPaused.current = true;
    return 'paused';
  };

  const doPull = async (auto) => {
    const { url, key } = syncCfg.current;
    if (!url || !key || syncBusy.current) return;
    syncBusy.current = true;
    setSyncInfo((s) => ({ ...s, status: 'busy', err: '' }));
    try {
      const r = await syncPull(url, key, auto ? syncMeta.current.version || 0 : 0);
      const local = JSON.stringify(syncDataRef.current);
      const dirty = syncMeta.current.hash ? hashStr(local) !== syncMeta.current.hash : hasRecords(syncDataRef.current);
      let outcome = 'done';
      if (r.unchanged) {
        // nothing new in the Sheet
      } else if (!r.data) {
        setSyncMeta(0, '');
      } else if (!dirty) {
        applyRemote(r.data, r.version);
      } else {
        outcome = await resolveConflict(r);
      }
      syncReady.current = true;
      setSyncInfo({ status: outcome === 'paused' ? 'paused' : 'ok', at: stamp(), err: '' });
      setSyncTick((n) => n + 1);
    } catch (err) {
      setSyncInfo((s) => ({ ...s, status: 'error', err: String((err && err.message) || err) }));
      if (!auto) notify(sbn() ? 'Sheet থেকে লোড করা যায়নি।' : 'Could not load from the Sheet.', 'error');
    } finally {
      syncBusy.current = false;
    }
  };

  const doPush = async (force) => {
    const { url, key } = syncCfg.current;
    if (!url || !key || syncBusy.current) return;
    syncBusy.current = true;
    setSyncInfo((s) => ({ ...s, status: 'busy', err: '' }));
    let again = false;
    try {
      const st = await runPush(force);
      if (st === 'conflict') again = true;
      else setSyncInfo({ status: 'ok', at: stamp(), err: '' });
    } catch (err) {
      setSyncInfo((s) => ({ ...s, status: 'error', err: String((err && err.message) || err) }));
    } finally {
      syncBusy.current = false;
    }
    if (again) await doPull(true);
  };

  useEffect(() => {
    if (!syncOn) {
      setSyncInfo({ status: 'off', at: '', err: '' });
      return undefined;
    }
    doPull(true);
    const onOnline = () => doPull(true);
    const onVisible = () => { if (document.visibilityState === 'visible') doPull(true); };
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [syncOn]);

  useEffect(() => {
    if (syncAdopt.current !== null) {
      setSyncMeta(syncAdopt.current, JSON.stringify(syncDataRef.current));
      syncAdopt.current = null;
      return undefined;
    }
    if (!syncOn || !syncReady.current || syncPaused.current) return undefined;
    const json = JSON.stringify(syncDataRef.current);
    const same = syncMeta.current.hash ? hashStr(json) === syncMeta.current.hash : !hasRecords(syncDataRef.current);
    if (same) return undefined;
    setSyncInfo((s) => (s.status === 'busy' ? s : { ...s, status: 'pending' }));
    const id = setTimeout(() => doPush(false), 3000);
    return () => clearTimeout(id);
  }, [clubSettings, students, coaches, competitions, scores, groupings, trainingRecords, attendance, activities, schedules, holidays, syncTick, syncOn]);

  // Filters & Selections
  const [studentSearch, setStudentSearch] = useState('');
  const [studentEventFilter, setStudentEventFilter] = useState('All');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [profileScoreCategory, setProfileScoreCategory] = useState('bksp');
  const [profileFilterCategory, setProfileFilterCategory] = useState('all');
  const [profileFromDate, setProfileFromDate] = useState('');
  const [profileToDate, setProfileToDate] = useState('');

  // Report Filters
  const [compReportName, setCompReportName] = useState('');
  const [compReportDate, setCompReportDate] = useState('');
  const [compReportEvent, setCompReportEvent] = useState('All');
  const [clubFromDate, setClubFromDate] = useState('');
  const [clubToDate, setClubToDate] = useState('');
  const [clubCategory, setClubCategory] = useState('all');
  const [clubStudent, setClubStudent] = useState('all');

  // Modals
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [studentForm, setStudentForm] = useState({
    name: '',
    photo: '',
    admissionDate: '',
    dob: '',
    passportNo: '',
    cadetNo: '',
    gender: 'Male',
    currentClass: '',
    event: '10m Air Pistol'
  });

  const [coachModalOpen, setCoachModalOpen] = useState(false);
  const [coachForm, setCoachForm] = useState({ name: '', specialty: '10m Air Pistol', phone: '', email: '' });

  const [scoreModalOpen, setScoreModalOpen] = useState(false);
  const [scoreTargetStudentId, setScoreTargetStudentId] = useState(null);
  const [editingScoreId, setEditingScoreId] = useState(null);
  const [scoreForm, setScoreForm] = useState({
    category: 'bksp',
    date: new Date().toISOString().slice(0, 10),
    competitionName: '',
    s1: 0,
    s2: 0,
    s3: 0,
    s4: 0,
    s5: 0,
    s6: 0
  });

  const [compModalOpen, setCompModalOpen] = useState(false);
  const [compView, setCompView] = useState('list');
  const [compFrom, setCompFrom] = useState('');
  const [compTo, setCompTo] = useState('');
  const [schedForm, setSchedForm] = useState({ from: '', to: '', rules: true, morning: '', evening: '', ids: [] });
  const [schedStudent, setSchedStudent] = useState('all');
  const [schedFrom, setSchedFrom] = useState('');
  const [schedTo, setSchedTo] = useState('');
  const [compForm, setCompForm] = useState({ title: '', date: '', event: '10m Air Pistol', venue: '' });

  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [groupForm, setGroupForm] = useState({ studentId: '', groupName: 'Group A', targetScore: 560, notes: '' });

  const [trainingModalOpen, setTrainingModalOpen] = useState(false);
  const [trainingForm, setTrainingForm] = useState({
    studentId: '',
    date: new Date().toISOString().slice(0, 10),
    sessionType: 'Dry Fire & Stance',
    roundsFired: 60,
    remarks: ''
  });

  const fileInputRef = useRef(null);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    window.clearTimeout(notify._t);
    notify._t = window.setTimeout(() => setToast(null), 3000);
  };

  const pushActivity = (text) => {
    setActivities((prev) => [
      { id: Date.now() + Math.random(), text, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 14)
    ]);
  };

  // Derived KPIs & Lists
  const avgPerformance = useMemo(() => {
    if (!scores.length) return '0.0';
    const sum = scores.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
    return (sum / scores.length).toFixed(1);
  }, [scores]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      const matchesEvent = studentEventFilter === 'All' || s.event === studentEventFilter;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.cadetNo || '').toLowerCase().includes(q) ||
        (s.passportNo || '').toLowerCase().includes(q);
      return matchesEvent && matchesQuery;
    });
  }, [students, studentSearch, studentEventFilter]);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || null,
    [students, selectedStudentId]
  );

  const selectedStudentScores = useMemo(() => {
    if (!selectedStudentId) return [];
    return scores.filter((sc) => {
      if (sc.studentId !== selectedStudentId) return false;
      if (profileFilterCategory !== 'all' && sc.category !== profileFilterCategory) return false;
      if (profileFromDate && sc.date < profileFromDate) return false;
      if (profileToDate && sc.date > profileToDate) return false;
      return true;
    });
  }, [scores, selectedStudentId, profileFilterCategory, profileFromDate, profileToDate]);

  const selectedStudentScoresByCategory = useMemo(
    () => selectedStudentScores.filter((sc) => sc.category === profileScoreCategory),
    [selectedStudentScores, profileScoreCategory]
  );

  const dashboardChartData = useMemo(
    () =>
      scores
        .slice()
        .sort((a, b) => String(a.date).localeCompare(String(b.date)))
        .slice(-10)
        .map((sc) => ({
          label: sc.date ? sc.date.slice(5) : 'Score',
          value: sc.total
        })),
    [scores]
  );

  const studentChartData = useMemo(
    () =>
      selectedStudentScoresByCategory
        .slice()
        .sort((a, b) => String(a.date).localeCompare(String(b.date)))
        .map((sc) => ({
          label: sc.date ? sc.date.slice(5) : 'Score',
          value: sc.total
        })),
    [selectedStudentScoresByCategory]
  );

  const studentStats = useMemo(() => {
    const arr = selectedStudentScoresByCategory
      .slice()
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (!arr.length) return null;
    const totals = arr.map((x) => x.total);
    const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
    const diff = totals.length > 1 ? totals[totals.length - 1] - totals[totals.length - 2] : null;
    return { count: arr.length, avg: avg.toFixed(1), best: Math.max(...totals), latest: totals[totals.length - 1], diff };
  }, [selectedStudentScoresByCategory]);

  const competitionReportRows = useMemo(() => {
    const q = compReportName.trim().toLowerCase();
    return scores
      .filter((sc) => {
        const st = students.find((s) => s.id === sc.studentId);
        const matchName = !q || (sc.competitionName || '').toLowerCase().includes(q);
        const matchDate = !compReportDate || sc.date === compReportDate;
        const matchEvent = compReportEvent === 'All' || (st && st.event === compReportEvent);
        return matchName && matchDate && matchEvent;
      })
      .map((sc) => {
        const st = students.find((s) => s.id === sc.studentId);
        return {
          ...sc,
          studentName: st?.name || 'Unknown',
          cadetNo: st?.cadetNo || '—',
          event: st?.event || '—'
        };
      })
      .sort((a, b) => b.total - a.total)
      .map((r, i) => ({ ...r, rank: i + 1 }));
  }, [scores, students, compReportName, compReportDate, compReportEvent]);

  const clubRangeScores = useMemo(
    () =>
      scores.filter((sc) => {
        if (clubFromDate && sc.date < clubFromDate) return false;
        if (clubToDate && sc.date > clubToDate) return false;
        if (clubCategory !== 'all' && sc.category !== clubCategory) return false;
        if (clubStudent !== 'all' && sc.studentId !== clubStudent) return false;
        return true;
      }),
    [scores, clubFromDate, clubToDate, clubCategory, clubStudent]
  );

  // Handlers
  const openAddStudentModal = (presetEvent = '10m Air Pistol') => {
    setEditingStudentId(null);
    setStudentForm({
      name: '',
      photo: '',
      admissionDate: '',
      dob: '',
      passportNo: '',
      cadetNo: '',
      gender: 'Male',
      currentClass: '',
      event: presetEvent
    });
    setStudentModalOpen(true);
  };

  const openEditStudentModal = (st) => {
    setEditingStudentId(st.id);
    setStudentForm({ ...st });
    setStudentModalOpen(true);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setStudentForm((prev) => ({ ...prev, photo: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (!studentForm.name.trim()) {
      notify(lang === 'bn' ? 'শিক্ষার্থীর নাম আবশ্যক।' : 'Student name is required.', 'error');
      return;
    }
    if (editingStudentId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudentId ? { ...studentForm, id: editingStudentId } : s))
      );
      pushActivity(`Updated student: ${studentForm.name}`);
      notify('Student updated.');
    } else {
      const newStudent = { ...studentForm, id: String(Date.now()) };
      setStudents((prev) => [newStudent, ...prev]);
      setAttendance((prev) => [{ id: `att_${newStudent.id}`, studentId: newStudent.id, status: 'present' }, ...prev]);
      pushActivity(`Registered student: ${newStudent.name} (${newStudent.event})`);
      notify('Student added.');
    }
    setStudentModalOpen(false);
  };

  const handleDeleteStudent = (id) =>
    askConfirm(lang === 'bn' ? 'এই শিক্ষার্থী ও তার সব স্কোর মুছে যাবে। নিশ্চিত?' : 'Delete this student and all their scores?', () => doDeleteStudent(id));
  const doDeleteStudent = (id) => {
    setGroupings((prev) => prev.filter((g) => g.studentId !== id));
    setTrainingRecords((prev) => prev.filter((r) => r.studentId !== id));
    const st = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setScores((prev) => prev.filter((sc) => sc.studentId !== id));
    setAttendance((prev) => prev.filter((a) => a.studentId !== id));
    if (selectedStudentId === id) {
      setSelectedStudentId(null);
      setActiveTab('students');
    }
    if (st) pushActivity(`Removed student: ${st.name}`);
    notify('Student deleted.');
  };

  const handleSaveCoach = (e) => {
    e.preventDefault();
    if (!coachForm.name.trim()) return;
    const c = { ...coachForm, id: String(Date.now()) };
    setCoaches((prev) => [c, ...prev]);
    pushActivity(`Added coach: ${c.name}`);
    setCoachForm({ name: '', specialty: '10m Air Pistol', phone: '', email: '' });
    setCoachModalOpen(false);
    notify('Coach added.');
  };

  const openAddScoreModal = (studentId, defaultCategory = 'bksp') => {
    setEditingScoreId(null);
    setScoreTargetStudentId(studentId);
    setScoreForm({
      category: defaultCategory,
      date: new Date().toISOString().slice(0, 10),
      competitionName: '',
      s1: 0,
      s2: 0,
      s3: 0,
      s4: 0,
      s5: 0,
      s6: 0
    });
    setScoreModalOpen(true);
  };

  const openEditScoreModal = (sc) => {
    setEditingScoreId(sc.id);
    setScoreTargetStudentId(sc.studentId);
    setScoreForm({ ...sc });
    setScoreModalOpen(true);
  };

  const calculatedScoreTotal = r1(
    clampS(scoreForm.s1) +
    clampS(scoreForm.s2) +
    clampS(scoreForm.s3) +
    clampS(scoreForm.s4) +
    clampS(scoreForm.s5) +
    clampS(scoreForm.s6));

  const handleSaveScore = (e) => {
    e.preventDefault();
    if (!scoreTargetStudentId) return;
    const payload = {
      ...scoreForm,
      studentId: scoreTargetStudentId,
      competitionName: scoreForm.competitionName.trim() || 'Session',
      s1: clampS(scoreForm.s1),
      s2: clampS(scoreForm.s2),
      s3: clampS(scoreForm.s3),
      s4: clampS(scoreForm.s4),
      s5: clampS(scoreForm.s5),
      s6: clampS(scoreForm.s6),
      total: calculatedScoreTotal
    };
    if (editingScoreId) {
      setScores((prev) => prev.map((sc) => (sc.id === editingScoreId ? { ...payload, id: editingScoreId } : sc)));
      notify('Score updated.');
    } else {
      setScores((prev) => [{ ...payload, id: String(Date.now()) }, ...prev]);
      const st = students.find((s) => s.id === scoreTargetStudentId);
      pushActivity(`Score ${payload.total} added for ${st?.name || 'student'}`);
      notify('Score added.');
    }
    setScoreModalOpen(false);
  };

  const handleSaveCompetition = (e) => {
    e.preventDefault();
    if (!compForm.title.trim()) return;
    const item = { ...compForm, id: String(Date.now()) };
    setCompetitions((prev) => [item, ...prev]);
    pushActivity(`Added competition: ${item.title}`);
    setCompForm({ title: '', date: '', event: '10m Air Pistol', venue: '' });
    setCompModalOpen(false);
    notify('Competition added.');
  };

  const handleSaveGrouping = (e) => {
    e.preventDefault();
    if (!groupForm.studentId) return;
    setGroupings((prev) => [{ ...groupForm, id: String(Date.now()) }, ...prev]);
    setGroupModalOpen(false);
    notify('Grouping saved.');
  };

  const handleSaveTraining = (e) => {
    e.preventDefault();
    if (!trainingForm.studentId) return;
    setTrainingRecords((prev) => [{ ...trainingForm, id: String(Date.now()) }, ...prev]);
    setTrainingModalOpen(false);
    notify('Training record saved.');
  };

  const setAttendanceStatus = (studentId, status) => {
    setAttendance((prev) => {
      const exists = prev.some((a) => a.studentId === studentId);
      if (exists) return prev.map((a) => (a.studentId === studentId ? { ...a, status } : a));
      return [{ id: `att_${studentId}`, studentId, status }, ...prev];
    });
  };

  const backupFileRef = useRef(null);
  const exportBackup = () => {
    const data = { clubSettings, students, coaches, competitions, scores, groupings, trainingRecords, attendance, activities, schedules, holidays };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `bksp_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const importBackup = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result));
        if (!Array.isArray(d.students) || !Array.isArray(d.scores)) throw new Error('invalid');
        setClubSettings(d.clubSettings || clubSettings);
        setStudents(d.students);
        setCoaches(d.coaches || []);
        setCompetitions(d.competitions || []);
        setScores(d.scores);
        setGroupings(d.groupings || []);
        setTrainingRecords(d.trainingRecords || []);
        setAttendance(d.attendance || []);
        setActivities(d.activities || []);
        setSchedules(d.schedules || []);
        setHolidays(d.holidays || []);
        notify(lang === 'bn' ? 'ব্যাকআপ রিস্টোর হয়েছে।' : 'Backup restored.');
      } catch (err) {
        notify(lang === 'bn' ? 'ব্যাকআপ ফাইলটি সঠিক নয়।' : 'Invalid backup file.', 'error');
      }
    };
    reader.readAsText(f);
    e.target.value = '';
  };

  const categoryLabel = (cat) => {
    if (cat === 'bksp') return t.bkspScore;
    if (cat === 'federation') return t.federationScore;
    if (cat === 'practice') return t.practiceScore;
    return t.groupingScore;
  };

  const bn = lang === 'bn';
  const nameOf = (id) => students.find((s) => s.id === id)?.name || '—';
  const rangeText = (a, b) => `${bn ? 'তারিখ' : 'Date'}: ${a || (bn ? 'শুরু' : 'Start')} → ${b || (bn ? 'আজ পর্যন্ত' : 'Latest')}`;

  const graphModel = () => {
    const cats = graphCat === 'all' ? ['bksp', 'federation', 'practice', 'grouping'] : [graphCat];
    const base = scores.filter((sc) => sc.studentId === selectedStudentId && (!graphFrom || sc.date >= graphFrom) && (!graphTo || sc.date <= graphTo));
    const series = cats
      .map((cat) => {
        const cnt = {};
        const pts = base
          .filter((sc) => sc.category === cat)
          .slice()
          .sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.id).localeCompare(String(b.id)))
          .map((sc) => {
            cnt[sc.date] = (cnt[sc.date] || 0) + 1;
            return { date: sc.date, key: `${sc.date}#${String(cnt[sc.date]).padStart(3, '0')}`, value: Number(sc.total) || 0 };
          });
        return { name: categoryLabel(cat), color: GRAPH_COLORS[cat], points: pts };
      })
      .filter((x) => x.points.length);
    const dates = [...new Set(series.flatMap((x) => x.points.map((p) => p.key)))].sort();
    return {
      title: `${selectedStudent?.name || ''} - ${bn ? 'স্কোর গ্রাফ' : 'Score Graph'}`,
      subtitle: `${graphCat === 'all' ? (bn ? 'সব ক্যাটাগরি' : 'All Categories') : categoryLabel(graphCat)} | ${rangeText(graphFrom, graphTo)}`,
      series,
      dates
    };
  };
  const saveGraphJpg = () => {
    const svg = buildGraphSvg({ ...graphModel(), forExport: true });
    if (!svg) { notify(bn ? 'এই সময়ে কোনো স্কোর নেই।' : 'No scores in this range.', 'error'); return; }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width * 2;
      c.height = img.height * 2;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.scale(2, 2);
      ctx.drawImage(img, 0, 0);
      setGraphImg({ url: c.toDataURL('image/jpeg', 0.95), name: `${(selectedStudent?.name || 'student').replace(/\s+/g, '_')}_graph.jpg` });
    };
    img.onerror = () => notify(bn ? 'ছবি তৈরি করা যায়নি।' : 'Could not create image.', 'error');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  const repNames = [...new Set(scores.filter((sc) => sc.date === repDate).map((sc) => sc.competitionName).filter(Boolean))];
  const repSorted = scores.filter((sc) => sc.date === repDate && sc.competitionName === repName).sort((a, b) => b.total - a.total);
  const repHeaders = [bn ? 'র‍্যাংক' : 'Rank', bn ? 'নাম' : 'Name', bn ? 'ক্যাডেট নং' : 'Cadet No', bn ? 'ইভেন্ট' : 'Event', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', bn ? 'মোট' : 'Total'];
  const repRows = repSorted.map((sc) => {
    const st = students.find((x) => x.id === sc.studentId);
    return [repSorted.findIndex((x) => x.total === sc.total) + 1, st?.name || '—', st?.cadetNo || '', st?.event || '', sc.s1, sc.s2, sc.s3, sc.s4, sc.s5, sc.s6, sc.total];
  });
  const repTitleText = repTitle || repName;
  const repSubText = repSub || (repDate ? `${bn ? 'তারিখ' : 'Date'}: ${repDate}` : '');

  const compViewRows = scores
    .filter((sc) => (compView === 'international' ? sc.category === 'federation' : ['bksp', 'federation', 'practice'].includes(sc.category)))
    .filter((sc) => (!compFrom || sc.date >= compFrom) && (!compTo || sc.date <= compTo))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const compHeaders = [bn ? 'ক্রমিক নং' : 'Serial', bn ? 'তারিখ' : 'Date', bn ? 'নাম' : 'Student', bn ? 'ধরন' : 'Type', bn ? 'প্রতিযোগিতা' : 'Competition', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', bn ? 'মোট' : 'Total'];
  const compTableRows = compViewRows.map((sc, i) => [i + 1, sc.date, nameOf(sc.studentId), categoryLabel(sc.category), sc.competitionName, sc.s1, sc.s2, sc.s3, sc.s4, sc.s5, sc.s6, sc.total]);
  const compTitle = compView === 'international' ? (bn ? 'International Competition স্কোর' : 'International Competition Scores') : (bn ? 'All Competition স্কোর' : 'All Competition Scores');

  const schedRows = schedules
    .filter((x) => (schedStudent === 'all' || x.studentId === schedStudent) && (!schedFrom || x.date >= schedFrom) && (!schedTo || x.date <= schedTo))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)) || nameOf(a.studentId).localeCompare(nameOf(b.studentId)));
  const schedShowName = schedStudent === 'all';
  const schedHeaders = [bn ? 'ক্রমিক নং' : 'Serial', ...(schedShowName ? [bn ? 'নাম' : 'Name'] : []), bn ? 'তারিখ' : 'Date', bn ? 'সকালের সিডিউল' : 'Morning Schedule', bn ? 'বিকালের সিডিউল' : 'Evening Schedule'];
  const schedTableRows = schedRows.map((x, i) => [i + 1, ...(schedShowName ? [nameOf(x.studentId)] : []), x.date, x.morning, x.evening]);
  const schedTitle = `${bn ? 'প্রশিক্ষণ সিডিউল' : 'Training Schedule'} - ${schedShowName ? (bn ? 'সকল শিক্ষার্থী' : 'All Students') : nameOf(schedStudent)}`;

  const toggleSchedStudent = (id) =>
    setSchedForm((p) => ({ ...p, ids: p.ids.includes(id) ? p.ids.filter((x) => x !== id) : [...p.ids, id] }));
  const FIXED_HOLIDAYS = ['02-21', '03-26', '04-14', '05-01', '12-16', '12-25'];
  const holidayName = (iso) => holidays.find((h) => h.date === iso)?.name || (FIXED_HOLIDAYS.includes(iso.slice(5)) ? (bn ? 'জাতীয় দিবস' : 'National day') : '');
  const saveSchedule = (e) => {
    e.preventDefault();
    const from = schedForm.from;
    const to = schedForm.to || schedForm.from;
    if (!from || !schedForm.ids.length || to < from) {
      notify(bn ? 'সঠিক তারিখ ও কমপক্ষে একজন শিক্ষার্থী বাছাই করুন।' : 'Pick a valid date range and at least one student.', 'error');
      return;
    }
    const useRules = schedForm.rules && from !== to;
    const days = [];
    const d = new Date(from + 'T00:00:00Z');
    for (let i = 0; i < 400; i++) {
      const iso = d.toISOString().slice(0, 10);
      if (iso > to) break;
      const dow = d.getUTCDay();
      let m = schedForm.morning;
      let ev = schedForm.evening;
      let skip = false;
      if (useRules) {
        if (dow === 5 || holidayName(iso)) skip = true;
        if (dow === 6) m = '';
        if (dow === 2) ev = '';
        if (!m.trim() && !ev.trim()) skip = true;
      }
      if (!skip) days.push({ date: iso, morning: m, evening: ev });
      d.setUTCDate(d.getUTCDate() + 1);
    }
    if (!days.length) {
      notify(bn ? 'এই সময়ে বসানোর মতো কোনো দিন নেই।' : 'No eligible days in this range.', 'error');
      return;
    }
    const dates = days.map((x) => x.date);
    setSchedules((prev) => {
      const rest = prev.filter((x) => !(dates.includes(x.date) && schedForm.ids.includes(x.studentId)));
      const added = [];
      schedForm.ids.forEach((sid, i) => days.forEach((x, j) => added.push({ id: `${Date.now()}_${i}_${j}`, studentId: sid, date: x.date, morning: x.morning, evening: x.evening })));
      return [...rest, ...added];
    });
    notify(bn ? `${schedForm.ids.length} জনের জন্য ${days.length} দিনের সিডিউল সেভ হয়েছে।` : `Saved ${days.length} day(s) for ${schedForm.ids.length} student(s).`);
    setSchedForm({ from: '', to: '', rules: true, morning: '', evening: '', ids: [] });
  };
  const addHoliday = () => {
    if (!holidayForm.date) return;
    setHolidays((prev) => [...prev.filter((h) => h.date !== holidayForm.date), { id: String(Date.now()), date: holidayForm.date, name: holidayForm.name.trim() || (bn ? 'ছুটি' : 'Holiday') }].sort((a, b) => a.date.localeCompare(b.date)));
    setHolidayForm({ date: '', name: '' });
  };

  const compTabsBar = (
    <div className="flex flex-wrap gap-2">
      {[['list', bn ? 'প্রতিযোগিতা' : 'Competitions'], ['international', 'International Competition'], ['all', 'All Competition'], ['report', bn ? 'কম্পিটিশন রিপোর্ট' : 'Competition Report']].map(([id, label]) => (
        <button key={id} type="button" onClick={() => setCompView(id)} className={`px-4 py-2 rounded-xl text-sm font-semibold border ${compView === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}>
          {label}
        </button>
      ))}
    </div>
  );

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'events', label: t.events, icon: Target },
    { id: 'students', label: t.students, icon: Users },
    { id: 'coaches', label: t.coaches, icon: UserCheck },
    { id: 'competitions', label: t.competitions, icon: Trophy },
    { id: 'grouping', label: t.grouping, icon: Layers },
    { id: 'training', label: t.training, icon: ClipboardList },
    { id: 'schedule', label: bn ? 'সিডিউল' : 'Schedule', icon: CalendarDays },
    { id: 'attendance', label: t.attendance, icon: CalendarCheck },
    { id: 'reports', label: t.reports, icon: FileBarChart2 },
    { id: 'settings', label: t.settings, icon: Settings }
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800">
      {confirmDlg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900 bg-opacity-60">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-4">
            <p className="text-sm text-slate-800">{confirmDlg.message}</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmDlg(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">{lang === 'bn' ? 'না' : 'Cancel'}</button>
              <button type="button" onClick={() => { const fn = confirmDlg.onYes; setConfirmDlg(null); fn(); }} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold">{lang === 'bn' ? 'হ্যাঁ, মুছুন' : 'Yes, delete'}</button>
            </div>
          </div>
        </div>
      )}

      {printDoc && (
        <div className="print-area fixed inset-0 z-50 bg-white text-black overflow-auto p-4 sm:p-8">
          <style>{`@page{size:A4 portrait;margin:12mm}.print-area>*{max-width:210mm;margin-left:auto;margin-right:auto}.print-area th{text-align:center!important}@media print{body *{visibility:hidden}.print-area,.print-area *{visibility:visible}.print-area{position:absolute;left:0;top:0;width:100%;padding:0!important}.print-area>*{max-width:none!important}.no-print{display:none!important}}`}</style>
          <div className="no-print flex gap-2 mb-5">
            <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">Print / Save as PDF</button>
            <button type="button" onClick={() => setPrintDoc(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">{lang === 'bn' ? 'বন্ধ করুন' : 'Close'}</button>
          </div>
          <div className="text-center border-b-4 border-black pb-3 mb-3">
            <p className="text-xl font-extrabold text-black">{printOrg[0]}</p>
            {printOrg[1] ? <p className="text-base font-semibold text-black">{printOrg[1]}</p> : null}
          </div>
          <h1 className="text-2xl font-extrabold text-center text-black">{printDoc.title}</h1>
          <p className="text-sm text-center text-black mb-4">{printDoc.subtitle}</p>
          <table className="w-full text-xs border-collapse">
            <thead><tr>{printDoc.headers.map((h) => (<th key={h} className="border-2 border-black bg-white text-black font-extrabold text-left px-2 py-2">{h}</th>))}</tr></thead>
            <tbody>
              {printDoc.rows.map((r, i) => (<tr key={i}>{r.map((c, j) => (<td key={j} className="border border-black text-black px-2 py-1.5 whitespace-pre-line">{c ?? ''}</td>))}</tr>))}
            </tbody>
          </table>
        </div>
      )}

      {graphImg && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 overflow-auto p-4">
          <div className="bg-white rounded-2xl p-4 max-w-3xl mx-auto space-y-3">
            <img src={graphImg.url} alt="Score graph" className="w-full h-auto border border-slate-200 rounded-xl" />
            <p className="text-xs text-slate-500">{lang === 'bn' ? 'ডাউনলোড না হলে ছবিটি চেপে ধরে "Save image" দিন।' : 'If download does not start, long-press the image and choose Save image.'}</p>
            <div className="flex gap-2">
              <a href={graphImg.url} download={graphImg.name} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">{lang === 'bn' ? 'JPG ডাউনলোড' : 'Download JPG'}</a>
              <button type="button" onClick={() => setGraphImg(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">{lang === 'bn' ? 'বন্ধ করুন' : 'Close'}</button>
            </div>
          </div>
        </div>
      )}

      {exportDlg && (() => {
        const k = exportDlg.kind;
        const [from, to, setFrom, setTo] = {
          comp: [compFrom, compTo, setCompFrom, setCompTo],
          sched: [schedFrom, schedTo, setSchedFrom, setSchedTo],
          graph: [graphFrom, graphTo, setGraphFrom, setGraphTo],
          profile: [profileFromDate, profileToDate, setProfileFromDate, setProfileToDate],
          club: [clubFromDate, clubToDate, setClubFromDate, setClubToDate]
        }[k];
        const catVal = k === 'graph' ? graphCat : k === 'profile' ? profileFilterCategory : clubCategory;
        const setCat = k === 'graph' ? setGraphCat : k === 'profile' ? setProfileFilterCategory : setClubCategory;
        const scoreRow = (sc) => [sc.date, categoryLabel(sc.category), sc.competitionName, sc.s1, sc.s2, sc.s3, sc.s4, sc.s5, sc.s6, sc.total];
        const scoreHead = ['Date', 'Category', 'Competition', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Total'];
        const run = () => {
          const a = exportDlg.action;
          setExportDlg(null);
          if (k === 'comp') {
            if (a === 'pdf') openPrintablePdfView(compTitle, rangeText(compFrom, compTo), compHeaders, compTableRows);
            else downloadExcelFile(`competition_${compView}.xls`, compHeaders, compTableRows, compTitle);
          } else if (k === 'sched') {
            if (a === 'pdf') openPrintablePdfView(schedTitle, rangeText(schedFrom, schedTo), schedHeaders, schedTableRows);
            else downloadExcelFile('schedule.xls', schedHeaders, schedTableRows, schedTitle);
          } else if (k === 'profile') {
            const rows = selectedStudentScores.map(scoreRow);
            if (a === 'pdf') openPrintablePdfView(`${selectedStudent.name} — ${lang === 'bn' ? 'স্কোর রিপোর্ট' : 'Score Report'}`, `Event: ${selectedStudent.event} | ${catVal === 'all' ? (lang === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories') : categoryLabel(catVal)} | ${rangeText(profileFromDate, profileToDate)}`, scoreHead, rows);
            else downloadExcelFile(`${selectedStudent.name}_scores`, scoreHead, rows, `${selectedStudent.name}`);
          } else if (k === 'club') {
            const head = [t.date, t.student, t.competitionName, t.total];
            const rows = clubRangeScores.map((sc) => [sc.date, nameOf(sc.studentId), sc.competitionName, sc.total]);
            if (a === 'pdf') openPrintablePdfView(t.dateRangeReportTitle, `${catVal === 'all' ? (lang === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories') : categoryLabel(catVal)} | ${rangeText(clubFromDate, clubToDate)}`, head, rows);
            else downloadExcelFile('club_date_range_report', head, rows, t.dateRangeReportTitle);
          } else {
            saveGraphJpg();
          }
        };
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900 bg-opacity-60">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-3">
              <h3 className="font-bold text-slate-900">{lang === 'bn' ? 'কোন সময়ের জন্য সেভ/প্রিন্ট করবেন?' : 'Choose what to save / print'}</h3>
              {(k === 'graph' || k === 'profile' || k === 'club') && (
                <label className="text-xs text-slate-500 block">{lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                  <select value={catVal} onChange={(e) => setCat(e.target.value)} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                    <option value="all">{lang === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories'}</option>
                    <option value="bksp">{categoryLabel('bksp')}</option>
                    <option value="federation">{categoryLabel('federation')}</option>
                    <option value="practice">{categoryLabel('practice')}</option>
                    <option value="grouping">{categoryLabel('grouping')}</option>
                  </select>
                </label>
              )}
              {k === 'club' && (
                <label className="text-xs text-slate-500 block">{t.students}
                  <select value={clubStudent} onChange={(e) => setClubStudent(e.target.value)} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                    <option value="all">{lang === 'bn' ? 'সব শিক্ষার্থী' : 'All students'}</option>
                    {students.map((s) => (<option key={s.id} value={s.id}>{s.name}</option>))}
                  </select>
                </label>
              )}
              <label className="text-xs text-slate-500 block">{lang === 'bn' ? 'তারিখ হতে' : 'From date'}<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" /></label>
              <label className="text-xs text-slate-500 block">{lang === 'bn' ? 'তারিখ পর্যন্ত' : 'To date'}<input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" /></label>
              <p className="text-xs text-slate-400">{lang === 'bn' ? 'তারিখ ফাঁকা রাখলে সব তারিখ ধরা হবে।' : 'Leave dates empty to include everything.'}</p>
              <div className="flex justify-end gap-2 pt-1">
                <button type="button" onClick={() => setExportDlg(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">{lang === 'bn' ? 'বাতিল' : 'Cancel'}</button>
                <button type="button" onClick={run} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">OK</button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900 bg-opacity-60 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Dark Navy Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-200 flex flex-col transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-800 border border-sky-400 flex items-center justify-center text-sky-400 shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <span className="font-bold text-sm text-white truncate">{t.appShort}</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id || (item.id === 'students' && activeTab === 'studentDetail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{t.freshStart}</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-slate-900 text-sm sm:text-base truncate">{t.appName}</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* ================= DASHBOARD ================= */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: t.totalStudents, value: students.length, icon: Users, accent: 'bg-sky-50 text-sky-600' },
                  { label: t.totalCoaches, value: coaches.length, icon: UserCheck, accent: 'bg-indigo-50 text-indigo-600' },
                  { label: t.totalCompetitions, value: competitions.length, icon: Trophy, accent: 'bg-amber-50 text-amber-600' },
                  { label: t.avgPerformance, value: avgPerformance, icon: Award, accent: 'bg-emerald-50 text-emerald-600' }
                ].map((kpi, idx) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
                      </div>
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-bold text-slate-900 text-base">{t.performanceChart}</h2>
                    <span className="text-xs text-slate-400">{scores.length} records</span>
                  </div>
                  <SvgLineChart data={dashboardChartData} />
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h2 className="font-bold text-slate-900 text-base mb-3">{t.recentActivities}</h2>
                  {activities.length ? (
                    <ul className="space-y-3 text-sm">
                      {activities.slice(0, 7).map((act) => (
                        <li key={act.id} className="flex items-start gap-2.5 text-slate-700">
                          <Activity className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <p className="truncate">{act.text}</p>
                            <span className="text-xs text-slate-400">{act.time}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-400 py-10 text-center">{t.noActivities}</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h2 className="font-bold text-slate-900 text-base mb-3">{t.recentResults}</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                      <tr>
                        <th className="px-4 py-2.5">{t.student}</th>
                        <th className="px-4 py-2.5">{t.competitionName}</th>
                        <th className="px-4 py-2.5">{t.date}</th>
                        <th className="px-4 py-2.5 text-right">{t.total}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {scores.slice(0, 6).map((sc) => {
                        const st = students.find((s) => s.id === sc.studentId);
                        return (
                          <tr key={sc.id}>
                            <td className="px-4 py-2.5 font-medium text-slate-900">{st?.name || '—'}</td>
                            <td className="px-4 py-2.5 text-slate-600">{sc.competitionName}</td>
                            <td className="px-4 py-2.5 text-slate-500">{sc.date}</td>
                            <td className="px-4 py-2.5 text-right font-bold text-sky-700">{sc.total}</td>
                          </tr>
                        );
                      })}
                      {!scores.length && (
                        <tr>
                          <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                            {t.noResults}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ================= SHOOTING EVENTS ================= */}
          {activeTab === 'events' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['10m Air Pistol', '25m Pistol'].map((ev) => {
                const count = students.filter((s) => s.event === ev).length;
                const title = ev === '10m Air Pistol' ? t.airPistol10m : t.pistol25m;
                return (
                  <div key={ev} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center mb-4">
                        <Target className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {t.totalStudents}: <span className="font-bold text-slate-900">{count}</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setStudentEventFilter(ev);
                          setActiveTab('students');
                        }}
                        className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700"
                      >
                        {t.viewStudents}
                      </button>
                      <button
                        type="button"
                        onClick={() => openAddStudentModal(ev)}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        {t.addStudent}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ================= STUDENTS ================= */}
          {activeTab === 'students' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 flex-1">
                  <div className="relative flex-1 min-w-0 w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder={t.searchStudents}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <select
                    value={studentEventFilter}
                    onChange={(e) => setStudentEventFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  >
                    <option value="All">{t.allEvents}</option>
                    <option value="10m Air Pistol">{t.airPistol10m}</option>
                    <option value="25m Pistol">{t.pistol25m}</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => openAddStudentModal('10m Air Pistol')}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  {t.addStudent}
                </button>
              </div>

              {filteredStudents.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredStudents.map((st) => {
                    const stScores = scores.filter((sc) => sc.studentId === st.id);
                    const avg = stScores.length
                      ? (stScores.reduce((a, b) => a + b.total, 0) / stScores.length).toFixed(1)
                      : '—';
                    return (
                      <div key={st.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          {st.photo ? (
                            <img
                              src={st.photo}
                              alt={st.name}
                              className="w-14 h-14 rounded-full object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-full bg-slate-900 text-sky-400 font-bold flex items-center justify-center shrink-0">
                              {getInitials(st.name)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <h3 className="font-bold text-slate-900 truncate">{st.name}</h3>
                            <p className="text-xs text-slate-500">{st.event}</p>
                            <p className="text-xs text-slate-400">
                              {st.cadetNo ? `Cadet: ${st.cadetNo}` : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl">
                          <span>Scores: {stScores.length}</span>
                          <span>Avg: {avg}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedStudentId(st.id);
                              setActiveTab('studentDetail');
                            }}
                            className="flex-1 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold flex items-center justify-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Profile & Scores
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(st)}
                            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600"
                            aria-label="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(st.id)}
                            className="p-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                  <p className="text-slate-500 text-sm">{t.noData}</p>
                  <button
                    type="button"
                    onClick={() => openAddStudentModal('10m Air Pistol')}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    {t.addStudent}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= STUDENT DETAIL + INTEGRATED SCORES ================= */}
          {activeTab === 'studentDetail' && selectedStudent && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('students')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.backToStudents}
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExportDlg({ kind: 'profile', action: 'pdf' })}
                    className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" />
                    {t.printReport}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportDlg({ kind: 'profile', action: 'pdf' })}
                    className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4" />
                    {t.downloadPdf}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportDlg({ kind: 'profile', action: 'excel' })}
                    className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    {t.exportExcel}
                  </button>
                </div>
              </div>

              {/* Profile Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row gap-5 items-start">
                {selectedStudent.photo ? (
                  <img
                    src={selectedStudent.photo}
                    alt={selectedStudent.name}
                    className="w-20 h-20 rounded-2xl object-cover border border-slate-200"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-slate-900 text-sky-400 text-xl font-bold flex items-center justify-center shrink-0">
                    {getInitials(selectedStudent.name)}
                  </div>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 w-full text-sm">
                  <div className="col-span-2 sm:col-span-4">
                    <h2 className="text-xl font-bold text-slate-900">{selectedStudent.name}</h2>
                    <p className="text-xs text-sky-700 font-semibold">{selectedStudent.event}</p>
                  </div>
                  <div><span className="text-slate-400 text-xs block">{t.cadetNo}</span>{selectedStudent.cadetNo || '—'}</div>
                  <div><span className="text-slate-400 text-xs block">{t.passportNo}</span>{selectedStudent.passportNo || '—'}</div>
                  <div><span className="text-slate-400 text-xs block">{t.gender}</span>{selectedStudent.gender || '—'}</div>
                  <div><span className="text-slate-400 text-xs block">{t.currentClass}</span>{selectedStudent.currentClass || '—'}</div>
                  <div><span className="text-slate-400 text-xs block">{t.admissionDate}</span>{selectedStudent.admissionDate || '—'}</div>
                  <div><span className="text-slate-400 text-xs block">{t.dob}</span>{selectedStudent.dob || '—'}</div>
                </div>
              </div>

              {/* Directly Below Profile: Date Range Filter + Chart + 4-Category Score Management */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    {(profileFromDate || profileToDate || profileFilterCategory !== 'all') && (
                      <button type="button" onClick={() => { setProfileFromDate(''); setProfileToDate(''); setProfileFilterCategory('all'); }} className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-medium inline-flex items-center gap-1">
                        <RotateCcw className="w-3.5 h-3.5" />
                        {lang === 'bn' ? 'ফিল্টার চালু • মুছুন' : 'Filter on • Reset'}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => openAddScoreModal(selectedStudent.id, profileScoreCategory)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    {t.addScore}
                  </button>
                </div>

                {studentStats && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      [lang === 'bn' ? 'মোট এন্ট্রি' : 'Entries', studentStats.count],
                      [lang === 'bn' ? 'গড়' : 'Average', studentStats.avg],
                      [lang === 'bn' ? 'সর্বোচ্চ' : 'Best', studentStats.best],
                      [lang === 'bn' ? 'সর্বশেষ' : 'Latest', studentStats.latest],
                      [lang === 'bn' ? 'আগেরটির তুলনায়' : 'vs Previous', studentStats.diff === null ? '—' : (studentStats.diff > 0 ? '+' : '') + studentStats.diff.toFixed(1)]
                    ].map(([l, v], i) => (
                      <div key={i} className="bg-slate-50 rounded-xl px-3 py-2.5">
                        <p className="text-xs text-slate-500">{l}</p>
                        <p className="text-lg font-bold text-slate-900">{v}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-end gap-2">
                    <button type="button" onClick={() => setExportDlg({ kind: 'graph', action: 'jpg' })} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">{bn ? 'গ্রাফ JPG সেভ' : 'Save Graph as JPG'}</button>
                  </div>
                  {(() => {
                    const m = graphModel();
                    const svg = m.series.length ? buildGraphSvg({ ...m, forExport: false }) : '';
                    return svg ? (
                      <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: svg }} />
                    ) : (
                      <div className="h-40 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-xl">{bn ? 'এই সময়ে কোনো স্কোর নেই' : 'No scores in this range'}</div>
                    );
                  })()}
                </div>

                {/* 4 Score Category Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3">
                  {[
                    { id: 'bksp', label: t.bkspScore },
                    { id: 'federation', label: t.federationScore },
                    { id: 'practice', label: t.practiceScore },
                    { id: 'grouping', label: t.groupingScore }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setProfileScoreCategory(tab.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                        profileScoreCategory === tab.id
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                      <tr>
                        <th className="px-3 py-2.5">#</th>
                        <th className="px-3 py-2.5">{t.date}</th>
                        <th className="px-3 py-2.5">{t.competitionName}</th>
                        <th className="px-3 py-2.5 text-center">S1</th>
                        <th className="px-3 py-2.5 text-center">S2</th>
                        <th className="px-3 py-2.5 text-center">S3</th>
                        <th className="px-3 py-2.5 text-center">S4</th>
                        <th className="px-3 py-2.5 text-center">S5</th>
                        <th className="px-3 py-2.5 text-center">S6</th>
                        <th className="px-3 py-2.5 text-right">{t.total}</th>
                        <th className="px-3 py-2.5 text-right">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedStudentScoresByCategory.map((sc, idx) => (
                        <tr key={sc.id}>
                          <td className="px-3 py-2.5 text-slate-500">{idx + 1}</td>
                          <td className="px-3 py-2.5 text-slate-600">{sc.date}</td>
                          <td className="px-3 py-2.5 font-medium text-slate-900">{sc.competitionName}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s1}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s2}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s3}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s4}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s5}</td>
                          <td className="px-3 py-2.5 text-center">{sc.s6}</td>
                          <td className="px-3 py-2.5 text-right font-bold text-sky-700">{sc.total}</td>
                          <td className="px-3 py-2.5 text-right space-x-1">
                            <button
                              type="button"
                              onClick={() => openEditScoreModal(sc)}
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
                              aria-label="Edit score"
                            >
                              <Edit3 className="w-3.5 h-3.5 inline" />
                            </button>
                            <button
                              type="button"
                              onClick={() => askConfirm(lang === 'bn' ? 'স্কোরটি মুছবেন?' : 'Delete this score?', () => setScores((prev) => prev.filter((item) => item.id !== sc.id)))}
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600"
                              aria-label="Delete score"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {!selectedStudentScoresByCategory.length && (
                        <tr>
                          <td colSpan={11} className="py-8 text-center text-slate-400">
                            {t.noScores}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= COACHES ================= */}
          {activeTab === 'coaches' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-slate-900 text-lg">{t.coaches}</h2>
                <button
                  type="button"
                  onClick={() => setCoachModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addCoach}
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="px-4 py-3">{t.coachName}</th>
                      <th className="px-4 py-3">{t.specialty}</th>
                      <th className="px-4 py-3">{t.phone}</th>
                      <th className="px-4 py-3">{t.email}</th>
                      <th className="px-4 py-3 text-right">{t.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {coaches.map((c) => (
                      <tr key={c.id}>
                        <td className="px-4 py-3 font-semibold text-slate-900">{c.name}</td>
                        <td className="px-4 py-3">{c.specialty}</td>
                        <td className="px-4 py-3">{c.phone || '—'}</td>
                        <td className="px-4 py-3">{c.email || '—'}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setCoaches((prev) => prev.filter((x) => x.id !== c.id))}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {!coaches.length && (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-400">
                          {t.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= COMPETITIONS ================= */}
          {activeTab === 'competitions' && compView === 'list' && (
            <div className="space-y-4">
              {compTabsBar}
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-slate-900 text-lg">{t.competitions}</h2>
                <button
                  type="button"
                  onClick={() => setCompModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addCompetition}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {competitions.map((comp) => (
                  <div key={comp.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                    <div className="flex items-start justify-between">
                      <h3 className="font-bold text-slate-900">{comp.title}</h3>
                      <button
                        type="button"
                        onClick={() => setCompetitions((prev) => prev.filter((x) => x.id !== comp.id))}
                        className="text-rose-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">{comp.event} • {comp.date || '—'}</p>
                    <p className="text-xs text-slate-600">{comp.venue || '—'}</p>
                  </div>
                ))}
                {!competitions.length && (
                  <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
                    {t.noData}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'competitions' && (compView === 'international' || compView === 'all') && (
            <div className="space-y-4">
              {compTabsBar}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex flex-wrap items-end gap-2">
                  <button type="button" onClick={() => setExportDlg({ kind: 'comp', action: 'pdf' })} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">PDF / Print</button>
                  <button type="button" onClick={() => setExportDlg({ kind: 'comp', action: 'excel' })} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">Excel</button>
                </div>
                <p className="text-xs text-slate-500">{compView === 'all' ? (bn ? 'গ্রুপিং স্কোর ছাড়া সব প্রতিযোগিতা' : 'All competitions except grouping') : (bn ? 'ফেডারেশন / আন্তর্জাতিক প্রতিযোগিতা' : 'Federation / international competitions')} • {compViewRows.length}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200">{compHeaders.map((h) => (<th key={h} className="px-2 py-2 whitespace-nowrap">{h}</th>))}</tr></thead>
                    <tbody>
                      {compTableRows.map((r, i) => (<tr key={i} className="border-b border-slate-100">{r.map((c, j) => (<td key={j} className="px-2 py-2 whitespace-nowrap text-slate-700">{c}</td>))}</tr>))}
                      {!compTableRows.length && (<tr><td colSpan={compHeaders.length} className="text-center text-slate-400 py-8">{t.noData}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'competitions' && compView === 'report' && (
            <div className="space-y-4">
              {compTabsBar}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="text-xs text-slate-500 block">{bn ? 'তারিখ' : 'Date'}
                    <input type="date" value={repDate} onChange={(e) => { setRepDate(e.target.value); setRepName(''); setRepTitle(''); setRepSub(''); }} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                  </label>
                  <label className="text-xs text-slate-500 block">{bn ? 'কম্পিটিশনের নাম' : 'Competition name'}
                    <select value={repName} onChange={(e) => { setRepName(e.target.value); setRepTitle(''); setRepSub(''); }} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                      <option value="">{repDate ? (repNames.length ? (bn ? 'নাম বাছাই করুন' : 'Select name') : (bn ? 'এই তারিখে কোনো স্কোর নেই' : 'No scores on this date')) : (bn ? 'আগে তারিখ দিন' : 'Pick a date first')}</option>
                      {repNames.map((n) => (<option key={n} value={n}>{n}</option>))}
                    </select>
                  </label>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 space-y-2">
                  <p className="text-xs font-semibold text-slate-700">{bn ? 'হেডলাইন (এডিট করে প্রিন্ট করা যাবে)' : 'Headline (editable before printing)'}</p>
                  <input type="text" value={clubSettings.printLine1 ?? 'Bangladesh Krira Shikkha Protishtan (BKSP)'} onChange={(e) => setClubSettings((p) => ({ ...p, printLine1: e.target.value }))} placeholder={bn ? 'প্রথম লাইন' : 'Line 1'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                  <input type="text" value={clubSettings.printLine2 ?? 'Shooting Department'} onChange={(e) => setClubSettings((p) => ({ ...p, printLine2: e.target.value }))} placeholder={bn ? 'দ্বিতীয় লাইন' : 'Line 2'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                  <input type="text" value={repTitleText} onChange={(e) => setRepTitle(e.target.value)} placeholder={bn ? 'রিপোর্টের শিরোনাম (কম্পিটিশনের নাম)' : 'Report title (competition name)'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold" />
                  <input type="text" value={repSubText} onChange={(e) => setRepSub(e.target.value)} placeholder={bn ? 'উপ-শিরোনাম (যেমন তারিখ, স্থান)' : 'Sub line (date, venue…)'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                  <p className="text-xs text-slate-400">{bn ? 'প্রথম দুই লাইন সব প্রিন্টে একই থাকবে ও সেভ হয়ে থাকবে।' : 'The first two lines are shared by all prints and are remembered.'}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={!repRows.length} onClick={() => openPrintablePdfView(repTitleText, repSubText, repHeaders, repRows)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold disabled:opacity-40">PDF / Print</button>
                  <button type="button" disabled={!repRows.length} onClick={() => downloadExcelFile('competition_report.xls', repHeaders, repRows, repTitleText)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold disabled:opacity-40">Excel</button>
                </div>

                {repName && (
                  <div className="border border-slate-300 rounded-xl p-4 text-black">
                    <p className="text-center font-extrabold">{clubSettings.printLine1 ?? 'Bangladesh Krira Shikkha Protishtan (BKSP)'}</p>
                    {(clubSettings.printLine2 ?? 'Shooting Department') ? <p className="text-center text-sm font-semibold">{clubSettings.printLine2 ?? 'Shooting Department'}</p> : null}
                    <p className="text-center text-lg font-extrabold mt-2">{repTitleText}</p>
                    <p className="text-center text-xs mb-3">{repSubText}</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs border-collapse">
                        <thead><tr>{repHeaders.map((h) => (<th key={h} className="border-2 border-black px-2 py-1.5 text-left font-extrabold whitespace-nowrap">{h}</th>))}</tr></thead>
                        <tbody>{repRows.map((r, i) => (<tr key={i}>{r.map((c, j) => (<td key={j} className="border border-black px-2 py-1.5 whitespace-nowrap">{c}</td>))}</tr>))}</tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= SCHEDULE ================= */}
          {activeTab === 'schedule' && (
            <div className="space-y-4">
              <h2 className="font-bold text-slate-900 text-lg">{bn ? 'সিডিউল' : 'Schedule'}</h2>
              <form onSubmit={saveSchedule} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs text-slate-500 block">{bn ? 'তারিখ হতে' : 'From date'}<input type="date" value={schedForm.from} onChange={(e) => setSchedForm((p) => ({ ...p, from: e.target.value }))} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" /></label>
                  <label className="text-xs text-slate-500 block">{bn ? 'তারিখ পর্যন্ত' : 'To date'}<input type="date" value={schedForm.to} onChange={(e) => setSchedForm((p) => ({ ...p, to: e.target.value }))} className="block w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" /></label>
                </div>
                <label className="flex items-start gap-2 text-xs text-slate-600">
                  <input type="checkbox" checked={schedForm.rules} onChange={(e) => setSchedForm((p) => ({ ...p, rules: e.target.checked }))} className="mt-0.5" />
                  <span>{bn ? 'শুক্রবার ও ছুটির দিন বাদ, শনিবার সকাল নেই, মঙ্গলবার বিকাল নেই (শুধু একাধিক দিনের জন্য; একটি নির্দিষ্ট তারিখ দিলে সরাসরি বসবে)' : 'Skip Fridays & holidays, no morning on Saturday, no evening on Tuesday (applies to multi-day ranges only; a single date is placed exactly)'}</span>
                </label>
                <textarea rows={3} value={schedForm.morning} onChange={(e) => setSchedForm((p) => ({ ...p, morning: e.target.value }))} placeholder={bn ? 'সকালের সিডিউল (একাধিক লাইন লেখা যাবে)' : 'Morning schedule (multiple lines allowed)'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                <textarea rows={3} value={schedForm.evening} onChange={(e) => setSchedForm((p) => ({ ...p, evening: e.target.value }))} placeholder={bn ? 'বিকালের সিডিউল (একাধিক লাইন লেখা যাবে)' : 'Evening schedule (multiple lines allowed)'} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">{bn ? 'শিক্ষার্থী বাছাই করুন' : 'Select students'} ({schedForm.ids.length})</p>
                  <div className="flex gap-2 text-xs">
                    <button type="button" onClick={() => setSchedForm((p) => ({ ...p, ids: students.map((s) => s.id) }))} className="px-3 py-1 rounded-lg border border-slate-200">{bn ? 'সবাই' : 'All'}</button>
                    <button type="button" onClick={() => setSchedForm((p) => ({ ...p, ids: [] }))} className="px-3 py-1 rounded-lg border border-slate-200">{bn ? 'মুছুন' : 'Clear'}</button>
                  </div>
                </div>
                <div className="max-h-56 overflow-y-auto border border-slate-200 rounded-xl p-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {students.map((s) => (
                    <label key={s.id} className="flex items-center gap-2 text-sm text-slate-700 px-2 py-1 rounded-lg">
                      <input type="checkbox" checked={schedForm.ids.includes(s.id)} onChange={() => toggleSchedStudent(s.id)} />
                      {s.name}
                    </label>
                  ))}
                  {!students.length && <p className="text-sm text-slate-400 p-2">{t.noData}</p>}
                </div>
                <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">{bn ? 'সিডিউল সেভ করুন' : 'Save Schedule'}</button>
              </form>

              <details className="bg-white rounded-2xl border border-slate-200 p-5">
                <summary className="text-sm font-semibold text-slate-800 cursor-pointer">{bn ? 'সরকারি ছুটির তালিকা' : 'Public holidays'} ({holidays.length})</summary>
                <div className="space-y-3 mt-3">
                  <p className="text-xs text-slate-500">{bn ? 'এই দিনগুলো নিজে থেকেই বাদ যায়: ২১ ফেব্রুয়ারি, ২৬ মার্চ, ১৪ এপ্রিল, ১ মে, ১৬ ডিসেম্বর, ২৫ ডিসেম্বর। ঈদ, দুর্গাপূজা ইত্যাদি চাঁদ-নির্ভর ছুটি সরকারি ঘোষণা দেখে নিচে যোগ করুন।' : 'These are skipped automatically: Feb 21, Mar 26, Apr 14, May 1, Dec 16, Dec 25. Add moon-based holidays (Eid, Durga Puja etc.) below from the official list.'}</p>
                  <div className="flex flex-wrap gap-2">
                    <input type="date" value={holidayForm.date} onChange={(e) => setHolidayForm((p) => ({ ...p, date: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                    <input type="text" value={holidayForm.name} onChange={(e) => setHolidayForm((p) => ({ ...p, name: e.target.value }))} placeholder={bn ? 'ছুটির নাম (যেমন ঈদুল ফিতর)' : 'Holiday name'} className="px-3 py-2 rounded-xl border border-slate-200 text-sm flex-1 min-w-0" />
                    <button type="button" onClick={addHoliday} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">{bn ? 'যোগ' : 'Add'}</button>
                  </div>
                  {holidays.map((h) => (
                    <div key={h.id} className="flex items-center justify-between text-sm border-b border-slate-100 py-1.5">
                      <span>{h.date} — {h.name}</span>
                      <button type="button" onClick={() => setHolidays((prev) => prev.filter((x) => x.id !== h.id))} className="text-rose-600 text-xs font-semibold">{bn ? 'মুছুন' : 'Delete'}</button>
                    </div>
                  ))}
                </div>
              </details>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex flex-wrap items-end gap-2">
                  <select value={schedStudent} onChange={(e) => setSchedStudent(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                    <option value="all">{bn ? 'সকল শিক্ষার্থী' : 'All students'}</option>
                    {students.map((s) => (<option key={s.id} value={s.id}>{s.name}</option>))}
                  </select>
                  <button type="button" onClick={() => setExportDlg({ kind: 'sched', action: 'pdf' })} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">PDF / Print</button>
                  <button type="button" onClick={() => setExportDlg({ kind: 'sched', action: 'excel' })} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">Excel</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200">{schedHeaders.map((h) => (<th key={h} className="px-2 py-2 whitespace-nowrap">{h}</th>))}<th /></tr></thead>
                    <tbody>
                      {schedRows.map((x, i) => (
                        <tr key={x.id} className="border-b border-slate-100 align-top">
                          <td className="px-2 py-2 text-slate-500">{i + 1}</td>
                          {schedShowName && <td className="px-2 py-2 font-medium text-slate-900 whitespace-nowrap">{nameOf(x.studentId)}</td>}
                          <td className="px-2 py-2 whitespace-nowrap">{x.date}</td>
                          <td className="px-2 py-2 whitespace-pre-line min-w-40">{x.morning}</td>
                          <td className="px-2 py-2 whitespace-pre-line min-w-40">{x.evening}</td>
                          <td className="px-2 py-2 whitespace-nowrap">
                            <button type="button" onClick={() => { setSchedForm({ from: x.date, to: x.date, rules: true, morning: x.morning, evening: x.evening, ids: [x.studentId] }); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-sky-700 text-xs font-semibold mr-3">{bn ? 'এডিট/কপি' : 'Edit/Copy'}</button>
                            <button type="button" onClick={() => askConfirm(bn ? 'সিডিউলটি মুছবেন?' : 'Delete this schedule?', () => setSchedules((prev) => prev.filter((y) => y.id !== x.id)))} className="text-rose-600 text-xs font-semibold">{bn ? 'মুছুন' : 'Delete'}</button>
                          </td>
                        </tr>
                      ))}
                      {!schedRows.length && (<tr><td colSpan={schedHeaders.length + 1} className="text-center text-slate-400 py-8">{t.noData}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= PRACTICE GROUPING ================= */}
          {activeTab === 'grouping' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-slate-900 text-lg">{t.grouping}</h2>
                <button
                  type="button"
                  onClick={() => {
                    setGroupForm({ studentId: students[0]?.id || '', groupName: 'Group A', targetScore: 560, notes: '' });
                    setGroupModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addGrouping}
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="px-4 py-3">{t.student}</th>
                      <th className="px-4 py-3">{t.groupName}</th>
                      <th className="px-4 py-3">{t.targetScore}</th>
                      <th className="px-4 py-3">{t.coachNotes}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {groupings.map((g) => {
                      const st = students.find((s) => s.id === g.studentId);
                      return (
                        <tr key={g.id}>
                          <td className="px-4 py-3 font-medium">{st?.name || '—'}</td>
                          <td className="px-4 py-3">{g.groupName}</td>
                          <td className="px-4 py-3 font-semibold text-sky-700">{g.targetScore}</td>
                          <td className="px-4 py-3 text-slate-600">{g.notes || '—'}</td>
                        </tr>
                      );
                    })}
                    {!groupings.length && (
                      <tr>
                        <td colSpan={4} className="py-10 text-center text-slate-400">
                          {t.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TRAINING RECORDS ================= */}
          {activeTab === 'training' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-slate-900 text-lg">{t.training}</h2>
                <button
                  type="button"
                  onClick={() => {
                    setTrainingForm({
                      studentId: students[0]?.id || '',
                      date: new Date().toISOString().slice(0, 10),
                      sessionType: 'Dry Fire & Stance',
                      roundsFired: 60,
                      remarks: ''
                    });
                    setTrainingModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  {t.addTraining}
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="px-4 py-3">{t.date}</th>
                      <th className="px-4 py-3">{t.student}</th>
                      <th className="px-4 py-3">{t.sessionType}</th>
                      <th className="px-4 py-3">{t.roundsFired}</th>
                      <th className="px-4 py-3">{t.remarks}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {trainingRecords.map((tr) => {
                      const st = students.find((s) => s.id === tr.studentId);
                      return (
                        <tr key={tr.id}>
                          <td className="px-4 py-3">{tr.date}</td>
                          <td className="px-4 py-3 font-medium">{st?.name || '—'}</td>
                          <td className="px-4 py-3">{tr.sessionType}</td>
                          <td className="px-4 py-3">{tr.roundsFired}</td>
                          <td className="px-4 py-3 text-slate-600">{tr.remarks || '—'}</td>
                        </tr>
                      );
                    })}
                    {!trainingRecords.length && (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-400">
                          {t.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= ATTENDANCE ================= */}
          {activeTab === 'attendance' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-bold text-slate-900 text-lg">{t.markAttendance}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="px-4 py-3">{t.student}</th>
                      <th className="px-4 py-3">{t.shootingEvent}</th>
                      <th className="px-4 py-3 text-right">{t.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((st) => {
                      const current = attendance.find((a) => a.studentId === st.id)?.status || 'present';
                      return (
                        <tr key={st.id}>
                          <td className="px-4 py-3 font-medium text-slate-900">{st.name}</td>
                          <td className="px-4 py-3 text-slate-600">{st.event}</td>
                          <td className="px-4 py-3 text-right space-x-1.5">
                            {['present', 'absent', 'late'].map((status) => (
                              <button
                                key={status}
                                type="button"
                                onClick={() => setAttendanceStatus(st.id, status)}
                                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                                  current === status
                                    ? status === 'present'
                                      ? 'bg-emerald-600 text-white'
                                      : status === 'absent'
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-amber-500 text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {t[status]}
                              </button>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                    {!students.length && (
                      <tr>
                        <td colSpan={3} className="py-10 text-center text-slate-400">
                          {t.noData}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= REPORTS ================= */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              {/* Competition Report Generator */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" />
                      {t.competitionReportTitle}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">{t.competitionReportDesc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openPrintablePdfView(
                          `${clubSettings.clubName} — ${t.competitionReportTitle}`,
                          `Competition: ${compReportName || 'All'} | Date: ${compReportDate || 'All'} | Event: ${compReportEvent}`,
                          [t.rank, t.student, t.cadetNo, t.shootingEvent, t.competitionName, t.date, t.total],
                          competitionReportRows.map((r) => [
                            `#${r.rank}`,
                            r.studentName,
                            r.cadetNo,
                            r.event,
                            r.competitionName,
                            r.date,
                            `${r.total} / 600`
                          ])
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Printer className="w-4 h-4" />
                      {t.printReport}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openPrintablePdfView(
                          `${clubSettings.clubName} — ${t.competitionReportTitle}`,
                          `Competition: ${compReportName || 'All'} | Date: ${compReportDate || 'All'} | Event: ${compReportEvent}`,
                          [t.rank, t.student, t.cadetNo, t.shootingEvent, t.competitionName, t.date, t.total],
                          competitionReportRows.map((r) => [
                            `#${r.rank}`,
                            r.studentName,
                            r.cadetNo,
                            r.event,
                            r.competitionName,
                            r.date,
                            `${r.total} / 600`
                          ])
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <FileText className="w-4 h-4" />
                      {t.downloadPdf}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadExcelFile(
                          `competition_report_${compReportDate || 'all'}`,
                          [t.rank, t.student, t.cadetNo, t.shootingEvent, t.competitionName, t.date, t.total],
                          competitionReportRows.map((r) => [
                            r.rank,
                            r.studentName,
                            r.cadetNo,
                            r.event,
                            r.competitionName,
                            r.date,
                            r.total
                          ]),
                          `${clubSettings.clubName} — ${compReportName || 'Competition Report'}`
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      {t.exportExcel}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">{t.competitionName}</label>
                    <input
                      type="text"
                      list="comp-name-suggestions"
                      value={compReportName}
                      onChange={(e) => setCompReportName(e.target.value)}
                      placeholder="e.g. BKSP Open"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                    <datalist id="comp-name-suggestions">
                      {competitions.map((c) => (
                        <option key={c.id} value={c.title} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">{t.competitionDate}</label>
                    <input
                      type="date"
                      value={compReportDate}
                      onChange={(e) => setCompReportDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">{t.shootingEvent}</label>
                    <select
                      value={compReportEvent}
                      onChange={(e) => setCompReportEvent(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    >
                      <option value="All">{t.allEvents}</option>
                      <option value="10m Air Pistol">{t.airPistol10m}</option>
                      <option value="25m Pistol">{t.pistol25m}</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                      <tr>
                        <th className="px-4 py-3">{t.rank}</th>
                        <th className="px-4 py-3">{t.student}</th>
                        <th className="px-4 py-3">{t.cadetNo}</th>
                        <th className="px-4 py-3">{t.shootingEvent}</th>
                        <th className="px-4 py-3">{t.competitionName}</th>
                        <th className="px-4 py-3">{t.date}</th>
                        <th className="px-4 py-3 text-right">{t.total}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {competitionReportRows.map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3 font-bold text-amber-600">#{row.rank}</td>
                          <td className="px-4 py-3 font-semibold text-slate-900">{row.studentName}</td>
                          <td className="px-4 py-3 text-slate-500">{row.cadetNo}</td>
                          <td className="px-4 py-3 text-slate-600">{row.event}</td>
                          <td className="px-4 py-3 text-slate-700">{row.competitionName}</td>
                          <td className="px-4 py-3 text-slate-500">{row.date}</td>
                          <td className="px-4 py-3 text-right font-bold text-sky-700">{row.total} / 600</td>
                        </tr>
                      ))}
                      {!competitionReportRows.length && (
                        <tr>
                          <td colSpan={7} className="py-10 text-center text-slate-400">
                            {t.noData}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Date-Range Club Performance Report */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{t.dateRangeReportTitle}</h3>
                    <p className="text-xs text-slate-500">{clubRangeScores.length} records in range</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExportDlg({ kind: 'club', action: 'pdf' })}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportDlg({ kind: 'club', action: 'excel' })}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      Excel
                    </button>
                  </div>
                </div>
                <SvgBarChart
                  data={clubRangeScores.slice(-12).map((sc) => {
                    const st = students.find((s) => s.id === sc.studentId);
                    return { label: st?.name?.split(' ')[0] || sc.date.slice(5), value: sc.total };
                  })}
                />
              </div>

              {/* Master Tables Export */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 text-base mb-4">{t.masterExports}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: t.students,
                      headers: ['Name', 'Event', 'Cadet No', 'Class'],
                      rows: students.map((s) => [s.name, s.event, s.cadetNo, s.currentClass])
                    },
                    {
                      label: t.coaches,
                      headers: ['Name', 'Specialty', 'Phone', 'Email'],
                      rows: coaches.map((c) => [c.name, c.specialty, c.phone, c.email])
                    },
                    {
                      label: t.attendance,
                      headers: ['Student', 'Event', 'Status'],
                      rows: attendance.map((a) => {
                        const st = students.find((s) => s.id === a.studentId);
                        return [st?.name || '—', st?.event || '—', a.status];
                      })
                    },
                    {
                      label: 'Scores',
                      headers: ['Date', 'Student', 'Competition', 'Total'],
                      rows: scores.map((sc) => {
                        const st = students.find((s) => s.id === sc.studentId);
                        return [sc.date, st?.name || '—', sc.competitionName, sc.total];
                      })
                    }
                  ].map((box, i) => (
                    <div key={i} className="border border-slate-200 rounded-xl p-4 space-y-3">
                      <p className="font-semibold text-sm text-slate-800">{box.label}</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openPrintablePdfView(
                              `${clubSettings.clubName} — ${box.label}`,
                              t.printBannerNote,
                              box.headers,
                              box.rows
                            )
                          }
                          className="flex-1 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold"
                        >
                          PDF
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            downloadExcelFile(
                              `bksp_${box.label.toLowerCase()}`,
                              box.headers,
                              box.rows,
                              `${clubSettings.clubName} — ${box.label}`
                            )
                          }
                          className="flex-1 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold"
                        >
                          Excel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= CLUB SETTINGS ================= */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-2xl space-y-5">
              <div className="flex items-center gap-2.5">
                <Database className="w-5 h-5 text-sky-600" />
                <h2 className="font-bold text-slate-900 text-lg">{t.settings}</h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.clubNameLabel}</label>
                <input
                  type="text"
                  value={clubSettings.clubName}
                  onChange={(e) => setClubSettings((prev) => ({ ...prev, clubName: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.sheetsUrlLabel}</label>
                <input
                  type="url"
                  value={clubSettings.sheetsUrl}
                  onChange={(e) => setClubSettings((prev) => ({ ...prev, sheetsUrl: e.target.value }))}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <p className="text-xs text-slate-400 mt-1">{t.sheetsUrlHint}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{lang === 'bn' ? 'সিঙ্ক কী (পাসওয়ার্ড)' : 'Sync key (password)'}</label>
                <input
                  type="password"
                  value={clubSettings.syncKey || ''}
                  onChange={(e) => setClubSettings((prev) => ({ ...prev, syncKey: e.target.value }))}
                  placeholder="SECRET_KEY"
                  autoComplete="off"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <p className="text-xs text-slate-400 mt-1">{lang === 'bn' ? 'Apps Script-এ SECRET_KEY হিসেবে যা দিয়েছেন হুবহু সেটাই দিন। কী পুরোটা লেখা হলে নিচের "Sheet থেকে লোড" চাপুন।' : 'Use exactly the SECRET_KEY you set in Apps Script. After typing the full key, press "Load from Sheet" below.'}</p>
              </div>

              {syncOn && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <p className="text-sm font-semibold text-slate-800">
                    {syncInfo.status === 'busy' && (lang === 'bn' ? 'সিঙ্ক চলছে…' : 'Syncing…')}
                    {syncInfo.status === 'pending' && (lang === 'bn' ? 'পরিবর্তন সেভ হবে (কয়েক সেকেন্ডে)…' : 'Changes will be saved in a few seconds…')}
                    {syncInfo.status === 'ok' && (lang === 'bn' ? `✔ Sheet-এর সঙ্গে মিলে আছে (${syncInfo.at})` : `✔ In sync with the Sheet (${syncInfo.at})`)}
                    {syncInfo.status === 'paused' && (lang === 'bn' ? '⏸ সিঙ্ক বন্ধ আছে (ডেটা মেলেনি)' : '⏸ Sync paused (data differs)')}
                    {syncInfo.status === 'error' && (lang === 'bn' ? '⚠ সিঙ্ক হয়নি' : '⚠ Sync failed')}
                    {syncInfo.status === 'off' && (lang === 'bn' ? 'সিঙ্ক বন্ধ' : 'Sync off')}
                  </p>
                  {syncInfo.err ? <p className="text-xs text-rose-600 break-words">{syncInfo.err}</p> : null}
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => { syncPaused.current = false; doPull(false); }} className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold">
                      {lang === 'bn' ? 'Sheet থেকে লোড' : 'Load from Sheet'}
                    </button>
                    <button type="button" onClick={() => { syncPaused.current = false; doPush(false); }} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                      {lang === 'bn' ? 'এখনই Sheet-এ সেভ' : 'Save to Sheet now'}
                    </button>
                  </div>
                </div>
              )}

              <label className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={clubSettings.persistLocal}
                  onChange={(e) => setClubSettings((prev) => ({ ...prev, persistLocal: e.target.checked }))}
                  className="mt-1"
                />
                <div>
                  <span className="text-sm font-semibold text-slate-800 block">{t.localSaveLabel}</span>
                  <span className="text-xs text-slate-500">{t.localSaveHint}</span>
                </div>
              </label>

              <button
                type="button"
                onClick={() => notify('Settings saved.')}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
              >
                {t.saveSettings}
              </button>

              <div className="border-t border-slate-100 pt-5 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">{lang === 'bn' ? 'ব্যাকআপ ও রিস্টোর' : 'Backup & Restore'}</h3>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={exportBackup} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-1.5">
                    <Database className="w-4 h-4" />
                    {lang === 'bn' ? 'ব্যাকআপ ডাউনলোড' : 'Download Backup'}
                  </button>
                  <input ref={backupFileRef} type="file" accept="application/json" onChange={importBackup} className="hidden" />
                  <button type="button" onClick={() => backupFileRef.current?.click()} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold inline-flex items-center gap-1.5">
                    <Upload className="w-4 h-4" />
                    {lang === 'bn' ? 'ব্যাকআপ রিস্টোর' : 'Restore Backup'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= STUDENT MODAL ================= */}
      {studentModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStudent}
            className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg p-6 space-y-4 max-h-screen overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-lg">
                {editingStudentId ? t.editStudent : t.addStudent}
              </h3>
              <button type="button" onClick={() => setStudentModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.studentName} *</label>
                <input
                  type="text"
                  required
                  value={studentForm.name}
                  onChange={(e) => setStudentForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.profilePhoto}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={studentForm.photo}
                    onChange={(e) => setStudentForm((p) => ({ ...p, photo: e.target.value }))}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Upload className="w-4 h-4" />
                    Upload
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.shootingEvent}</label>
                <select
                  value={studentForm.event}
                  onChange={(e) => setStudentForm((p) => ({ ...p, event: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="10m Air Pistol">{t.airPistol10m}</option>
                  <option value="25m Pistol">{t.pistol25m}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.gender}</label>
                <select
                  value={studentForm.gender}
                  onChange={(e) => setStudentForm((p) => ({ ...p, gender: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.admissionDate}</label>
                <input
                  type="date"
                  value={studentForm.admissionDate}
                  onChange={(e) => setStudentForm((p) => ({ ...p, admissionDate: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.dob}</label>
                <input
                  type="date"
                  value={studentForm.dob}
                  onChange={(e) => setStudentForm((p) => ({ ...p, dob: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.cadetNo}</label>
                <input
                  type="text"
                  value={studentForm.cadetNo}
                  onChange={(e) => setStudentForm((p) => ({ ...p, cadetNo: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.passportNo}</label>
                <input
                  type="text"
                  value={studentForm.passportNo}
                  onChange={(e) => setStudentForm((p) => ({ ...p, passportNo: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.currentClass}</label>
                <input
                  type="text"
                  value={studentForm.currentClass}
                  onChange={(e) => setStudentForm((p) => ({ ...p, currentClass: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setStudentModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= SCORE MODAL ================= */}
      {scoreModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveScore} className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-lg">{editingScoreId ? t.editScore : t.addScore}</h3>
              <button type="button" onClick={() => setScoreModalOpen(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  value={scoreForm.category}
                  onChange={(e) => setScoreForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="bksp">{t.bkspScore}</option>
                  <option value="federation">{t.federationScore}</option>
                  <option value="practice">{t.practiceScore}</option>
                  <option value="grouping">{t.groupingScore}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.date}</label>
                <input
                  type="date"
                  value={scoreForm.date}
                  onChange={(e) => setScoreForm((p) => ({ ...p, date: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.competitionName}</label>
                <input
                  type="text"
                  value={scoreForm.competitionName}
                  onChange={(e) => setScoreForm((p) => ({ ...p, competitionName: e.target.value }))}
                  placeholder="e.g. BKSP Open Championship"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              {['s1', 's2', 's3', 's4', 's5', 's6'].map((key, idx) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {t.series} {idx + 1}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={scoreForm[key]}
                    onChange={(e) => setScoreForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between bg-slate-50 px-4 py-2.5 rounded-xl text-sm">
              <span className="font-semibold text-slate-600">{t.total}</span>
              <span className="font-bold text-sky-700 text-base">{calculatedScoreTotal} / 600</span>
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setScoreModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= COACH MODAL ================= */}
      {coachModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveCoach} className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">{t.addCoach}</h3>
            <input
              type="text"
              required
              placeholder={t.coachName}
              value={coachForm.name}
              onChange={(e) => setCoachForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={coachForm.specialty}
              onChange={(e) => setCoachForm((p) => ({ ...p, specialty: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="10m Air Pistol">{t.airPistol10m}</option>
              <option value="25m Pistol">{t.pistol25m}</option>
            </select>
            <input
              type="text"
              placeholder={t.phone}
              value={coachForm.phone}
              onChange={(e) => setCoachForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="email"
              placeholder={t.email}
              value={coachForm.email}
              onChange={(e) => setCoachForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCoachModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= COMPETITION MODAL ================= */}
      {compModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveCompetition} className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">{t.addCompetition}</h3>
            <input
              type="text"
              required
              placeholder={t.competitionName}
              value={compForm.title}
              onChange={(e) => setCompForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="date"
              value={compForm.date}
              onChange={(e) => setCompForm((p) => ({ ...p, date: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={compForm.event}
              onChange={(e) => setCompForm((p) => ({ ...p, event: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="10m Air Pistol">{t.airPistol10m}</option>
              <option value="25m Pistol">{t.pistol25m}</option>
            </select>
            <input
              type="text"
              placeholder={t.venue}
              value={compForm.venue}
              onChange={(e) => setCompForm((p) => ({ ...p, venue: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCompModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= GROUPING MODAL ================= */}
      {groupModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveGrouping} className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">{t.addGrouping}</h3>
            <select
              required
              value={groupForm.studentId}
              onChange={(e) => setGroupForm((p) => ({ ...p, studentId: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <input
              type="text"
              value={groupForm.groupName}
              onChange={(e) => setGroupForm((p) => ({ ...p, groupName: e.target.value }))}
              placeholder={t.groupName}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="number"
              value={groupForm.targetScore}
              onChange={(e) => setGroupForm((p) => ({ ...p, targetScore: Number(e.target.value) || 0 }))}
              placeholder={t.targetScore}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              value={groupForm.notes}
              onChange={(e) => setGroupForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder={t.coachNotes}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setGroupModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= TRAINING MODAL ================= */}
      {trainingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900 bg-opacity-60 flex items-center justify-center p-4">
          <form onSubmit={handleSaveTraining} className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">{t.addTraining}</h3>
            <select
              required
              value={trainingForm.studentId}
              onChange={(e) => setTrainingForm((p) => ({ ...p, studentId: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <input
              type="date"
              value={trainingForm.date}
              onChange={(e) => setTrainingForm((p) => ({ ...p, date: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              value={trainingForm.sessionType}
              onChange={(e) => setTrainingForm((p) => ({ ...p, sessionType: e.target.value }))}
              placeholder={t.sessionType}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="number"
              value={trainingForm.roundsFired}
              onChange={(e) => setTrainingForm((p) => ({ ...p, roundsFired: Number(e.target.value) || 0 }))}
              placeholder={t.roundsFired}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              value={trainingForm.remarks}
              onChange={(e) => setTrainingForm((p) => ({ ...p, remarks: e.target.value }))}
              placeholder={t.remarks}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setTrainingModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
                {t.cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                {t.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
