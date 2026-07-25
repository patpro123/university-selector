import { AH_THE, AH_QS, PSY_QS, PSY_THE, MED_QS, PILLAR_LABELS, URLS } from './data/rankings.js';
import { slugify } from './data/slug.js';
import { SEED as SEED_DETAILS } from './data/seed-details.js';

/* ================= CONSTANTS ================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const LS_STATE = 'uni-selector-state-v1';
const LS_PASS = 'uni-selector-pass';
const SUBJ_LABEL = { ah: 'A&H', psy: 'PSY', med: 'MEDIA' };

const pickKey = (slug, subject) => slug + '|' + subject;
const detKey = (slug, area) => slug + '|' + area;

/* ================= STATE ================= */
const state = {
  ah: { src: 'the', q: '', country: '' },
  psy: { src: 'qs', q: '', country: '' },
  med: { src: 'qs', q: '', country: '', ug: 'all' },
  view: 'all',            // 'all' | 'picks'
  picks: {},              // 'slug|subject' -> 'dream'|'reach'|'backup'
  notes: {},              // slug -> text
  details: {},            // 'slug|area' -> detail object
  research: {},           // slug -> deep research workspace object
  key: localStorage.getItem(LS_PASS) || null,
  online: false,
};

// UI-only open/edit tracking (not persisted server-side).
let editingKey = null;          // detKey being edited (inside the action sheet)
let editingNote = null;         // slug whose note is being edited
let currentResearchSlug = null; // slug of the open research page, if any
let currentSheet = null;        // {slug, subj} of the open action sheet, if any

// Curated starter cards as a base layer of state.details, so drill-downs show even with
// no backend/offline. Local edits and server data overlay on top of these.
function seedDetails() {
  const m = {};
  for (const r of SEED_DETAILS) {
    const slug = slugify(r.name);
    m[detKey(slug, r.area)] = {
      university_slug: slug,
      area: r.area,
      ug_courses: r.ug_courses || [],
      entry_requirements: r.entry_requirements || '',
      english_test: r.english_test || '',
      tuition_intl: r.tuition_intl || '',
      duration: r.duration || '',
      source_url: r.source_url || '',
      last_refreshed: null,
      is_edited: false,
    };
  }
  return m;
}

// slug -> {name, country, flag} built from all datasets (for the tray).
const META = {};
function indexData() {
  [AH_THE, AH_QS, PSY_QS, PSY_THE, MED_QS].forEach((ds) =>
    ds.forEach((r) => {
      const slug = slugify(r[1]);
      if (!META[slug]) META[slug] = { name: r[1], country: r[2], flag: r[3] };
    })
  );
}

/* ================= HELPERS ================= */
function esc(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}
function escAttr(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}
function isPicked(slug) {
  return ['ah', 'psy', 'med'].some((s) => state.picks[pickKey(slug, s)]);
}
function pickedSubjects(slug) {
  return ['ah', 'psy', 'med']
    .filter((s) => state.picks[pickKey(slug, s)])
    .map((s) => ({ subject: s, category: state.picks[pickKey(slug, s)] }));
}
function datasetFor(subj) {
  if (subj === 'ah') return state.ah.src === 'the' ? AH_THE : AH_QS;
  if (subj === 'psy') return state.psy.src === 'qs' ? PSY_QS : PSY_THE;
  return MED_QS;
}
function ugBadge(ug) {
  if (ug === 1) return '<span class="badge ok">UG journalism degree</span>';
  if (ug === 0) return '<span class="badge warn">No UG journalism</span>';
  return '';
}
function fmtDate(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  return isNaN(d) ? null : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
function coursesToText(arr) {
  return (arr || []).map((c) => (c.url ? `${c.name} | ${c.url}` : c.name)).join('\n');
}
function textToCourses(t) {
  return t
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [name, url] = l.split('|').map((s) => s.trim());
      return url ? { name, url } : { name };
    });
}

/* ================= PERSISTENCE ================= */
function persistLocal() {
  try {
    localStorage.setItem(
      LS_STATE,
      JSON.stringify({
        picks: state.picks,
        notes: state.notes,
        details: state.details,
        research: state.research,
      })
    );
  } catch { /* storage full / disabled — ignore */ }
}
function loadLocal() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_STATE) || '{}');
    state.picks = d.picks || {};
    state.notes = d.notes || {};
    state.research = d.research || {};
    // Curated seed is the base; locally-saved edits overlay on top.
    state.details = { ...seedDetails(), ...(d.details || {}) };
  } catch {
    state.details = seedDetails(); // corrupt cache — fall back to curated base
  }
}

/* ================= API ================= */
async function apiWrite(path, body) {
  const res = await fetch(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'x-board-key': state.key || '' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = new Error('write failed');
    err.status = res.status;
    throw err;
  }
  return res.json().catch(() => ({}));
}
function handleWriteError(e) {
  if (e && e.status === 401) {
    state.key = null;
    localStorage.removeItem(LS_PASS);
    updateLock();
    toast('Wrong passphrase — try again', true);
    openKeyModal();
  } else {
    setOnline(false);
    toast('Saved on this device (offline)');
  }
}
async function loadFromServer() {
  const res = await fetch('/api/state', { headers: { 'Cache-Control': 'no-store' } });
  if (!res.ok) throw new Error('load failed');
  const data = await res.json();
  state.picks = {};
  data.picks.forEach((p) => (state.picks[pickKey(p.university_slug, p.subject)] = p.category));
  state.notes = {};
  data.notes.forEach((n) => (state.notes[n.university_slug] = n.note_text));
  state.research = {};
  (data.research || []).forEach((r) => (state.research[r.university_slug] = r));
  // Server rows are authoritative, but fall back to curated seed for anything not yet
  // in the DB (e.g. a fresh deploy where db/seed.mjs hasn't run).
  state.details = seedDetails();
  data.details.forEach((d) => (state.details[detKey(d.university_slug, d.area)] = d));
  persistLocal();
}

/* ================= WRITE ACTIONS ================= */
function requireKey() {
  if (state.key) return true;
  openKeyModal();
  toast('Unlock editing to save', true);
  return false;
}
async function savePick(slug, subject, category) {
  if (!requireKey()) return;
  const k = pickKey(slug, subject);
  if (category) state.picks[k] = category;
  else delete state.picks[k];
  rerender(subject);
  renderTray();
  persistLocal();
  try {
    await apiWrite('/api/picks', { university_slug: slug, subject, category: category || null });
    setOnline(true);
  } catch (e) {
    handleWriteError(e);
  }
}
async function saveNote(slug, text, area) {
  if (!requireKey()) return;
  if (text.trim()) state.notes[slug] = text;
  else delete state.notes[slug];
  editingNote = null;
  rerender(area);
  persistLocal();
  try {
    await apiWrite('/api/notes', { university_slug: slug, note_text: text });
    setOnline(true);
    toast('Note saved');
  } catch (e) {
    handleWriteError(e);
  }
}
async function saveDetails(slug, area, row) {
  if (!requireKey()) return;
  const f = (name) => row.querySelector(`[data-f="${name}"]`);
  const payload = {
    entry_requirements: f('entry_requirements').value.trim(),
    english_test: f('english_test').value.trim(),
    duration: f('duration').value.trim(),
    tuition_intl: f('tuition_intl').value.trim(),
    source_url: f('source_url').value.trim(),
    ug_courses: textToCourses(f('courses').value),
  };
  state.details[detKey(slug, area)] = {
    university_slug: slug,
    area,
    ...payload,
    last_refreshed: new Date().toISOString(),
    is_edited: true,
  };
  editingKey = null;
  rerender(area);
  persistLocal();
  try {
    await apiWrite(`/api/details/${encodeURIComponent(slug)}/${area}`, payload);
    setOnline(true);
    toast('Details saved');
  } catch (e) {
    handleWriteError(e);
  }
}

async function saveResearch(slug) {
  if (!requireKey()) return;
  const g = (name) => document.querySelector(`#rwrap [data-rf="${name}"]`);
  const payload = {
    course_requirement: g('course_requirement').value,
    profile_requirement: g('profile_requirement').value,
    type_of_asks: g('type_of_asks').value,
    research_log: g('research_log').value,
  };
  const noteVal = g('note').value;
  state.research[slug] = { university_slug: slug, ...payload };
  if (noteVal.trim()) state.notes[slug] = noteVal;
  else delete state.notes[slug];
  persistLocal();
  setResearchStatus('saved');
  ['ah', 'psy', 'med'].forEach(render); // refresh note badges for when she returns
  try {
    await apiWrite(`/api/research/${encodeURIComponent(slug)}`, payload);
    await apiWrite('/api/notes', { university_slug: slug, note_text: noteVal });
    setOnline(true);
    toast('Research saved');
  } catch (e) {
    handleWriteError(e);
  }
}

/* ================= RENDER: ROWS ================= */
function render(subj) {
  const st = state[subj];
  const data = datasetFor(subj);
  const list = $(`#list-${subj}`);
  const q = st.q.toLowerCase();
  let rows = data.filter((r) => (!q || r[1].toLowerCase().includes(q)) && (!st.country || r[2] === st.country));
  if (subj === 'med' && st.ug === 'yes') rows = rows.filter((r) => r[5] === 1);
  if (state.view === 'picks') rows = rows.filter((r) => state.picks[pickKey(slugify(r[1]), subj)]);

  const srcName =
    subj === 'med'
      ? 'QS Communication & Media Studies 2026'
      : st.src === 'the'
      ? 'THE 2026 (Teaching·Research·Industry·Intl, 18 indicators)'
      : 'QS 2026 (reputation-weighted)';
  $(`#meta-${subj}`).innerHTML = `<b>${rows.length}</b> shown · ${srcName}${
    subj === 'psy' && st.src === 'the' ? ' · full 11–30 not yet published in mirror sources' : ''
  }`;

  if (!rows.length) {
    list.innerHTML =
      state.view === 'picks'
        ? '<div class="empty">No picks in this subject yet. Switch to “All universities”, tap a university and choose Dream / Reachable / Backup.</div>'
        : '<div class="empty">No universities match — clear the search or country filter.</div>';
    return;
  }
  list.innerHTML = rows.map((r) => rowHtml(r, subj)).join('');
}

// A row is now minimal and tappable — rank, name, country, score, and a single
// status chip. All actions live in the action sheet that opens on tap.
function rowHtml(r, subj) {
  const [rank, name, country, flag, score] = r;
  const slug = slugify(name);
  const cat = state.picks[pickKey(slug, subj)] || '';
  const hasNote = state.notes[slug] && state.notes[slug].trim();
  const medTag =
    subj === 'med'
      ? r[5] === 1
        ? '<span class="medtag ok">UG journalism</span>'
        : r[5] === 0
        ? '<span class="medtag warn">No UG journalism</span>'
        : ''
      : '';
  const scoreHtml = score != null ? `<div class="score"><div class="val">${score.toFixed(1)}</div></div>` : '';
  const chip = cat
    ? `<span class="pickchip ${cat}">${cat[0].toUpperCase()}</span>`
    : `<span class="pickchip add" aria-hidden="true">+</span>`;

  return `<div class="row ${cat ? 'cat-' + cat : ''}" data-slug="${slug}" data-subj="${subj}" data-open role="button" tabindex="0" aria-label="Open options for ${escAttr(name)}">
    <div class="rank">${rank}<small>rank</small></div>
    <div class="uni">
      <div class="name">${esc(name)}</div>
      <div class="country">${flag} ${esc(country)}${medTag ? ' ' + medTag : ''}</div>
    </div>
    <div class="right">
      ${scoreHtml}
      <div class="status">${hasNote ? '<span class="notedot" title="Has notes">📝</span>' : ''}${chip}<span class="chev">›</span></div>
    </div>
  </div>`;
}

/* ================= RENDER: DRILL-DOWN ================= */
function drillHtml(slug, area, name) {
  const dk = detKey(slug, area);
  const d = state.details[dk] || {};
  const src = d.source_url || URLS[name] || '';
  const editing = editingKey === dk;
  const noteEditing = editingNote === slug;
  const note = state.notes[slug] || '';

  if (editing) {
    return `
    <div class="drill-grid">
      <div class="field wide"><div class="lab">Minimum entry requirements — international (India)</div>
        <textarea data-f="entry_requirements" placeholder="e.g. A-levels A*AA / IB 40+ with specific subjects; portfolio if required…">${esc(d.entry_requirements || '')}</textarea></div>
      <div class="field"><div class="lab">English test</div>
        <input data-f="english_test" value="${escAttr(d.english_test || '')}" placeholder="IELTS 7.0 / TOEFL 100…"></div>
      <div class="field"><div class="lab">UG duration</div>
        <input data-f="duration" value="${escAttr(d.duration || '')}" placeholder="3 years (UK) / 4 years (US)"></div>
      <div class="field wide"><div class="lab">International UG tuition (approx / year)</div>
        <input data-f="tuition_intl" value="${escAttr(d.tuition_intl || '')}" placeholder="e.g. £28,000–38,000 / year"></div>
      <div class="field wide"><div class="lab">Humanities / relevant UG courses — one per line as “Name | https://link”</div>
        <textarea data-f="courses" placeholder="History | https://…&#10;English Literature | https://…">${esc(coursesToText(d.ug_courses))}</textarea></div>
      <div class="field wide"><div class="lab">Source URL (official admissions page)</div>
        <input data-f="source_url" value="${escAttr(src)}" placeholder="https://university.edu/undergraduate/admissions"></div>
    </div>
    <div class="drill-actions">
      <button class="btn primary" data-savedetail>Save details</button>
      <button class="btn ghost" data-canceledit>Cancel</button>
    </div>`;
  }

  const val = (v) =>
    v && String(v).trim()
      ? `<div class="val">${esc(v)}</div>`
      : `<div class="val empty-val">Not added yet — Edit to fill, or open the official page to research.</div>`;
  const courses =
    d.ug_courses && d.ug_courses.length
      ? `<ul class="courses">${d.ug_courses
          .map((c) =>
            c.url
              ? `<li><a href="${escAttr(c.url)}" target="_blank" rel="noopener">${esc(c.name)} ↗</a></li>`
              : `<li>${esc(c.name)}</li>`
          )
          .join('')}</ul>`
      : `<div class="val empty-val">Not added yet.</div>`;
  const refreshed = fmtDate(d.last_refreshed);

  return `
    <div class="drill-grid">
      <div class="field wide"><div class="lab">Minimum entry requirements — international (India)</div>${val(d.entry_requirements)}</div>
      <div class="field"><div class="lab">English test</div>${val(d.english_test)}</div>
      <div class="field"><div class="lab">UG duration</div>${val(d.duration)}</div>
      <div class="field wide"><div class="lab">International UG tuition (approx)</div>${val(d.tuition_intl)}</div>
      <div class="field wide"><div class="lab">Humanities / relevant UG courses</div>${courses}</div>
    </div>
    <div class="drill-meta">
      ${src ? `<a href="${escAttr(src)}" target="_blank" rel="noopener">↗ Official page</a>` : ''}
      ${
        refreshed
          ? `<span>Updated ${refreshed}${d.is_edited ? ' · edited by you' : ''}</span>`
          : `<span class="stale">Starter data — verify at source</span>`
      }
    </div>
    <div class="drill-actions">
      ${src ? `<button class="btn small" data-refresh data-url="${escAttr(src)}">↻ Refresh from site</button>` : ''}
      <button class="btn small" data-edit>✎ Edit details</button>
    </div>
    <div class="notebox">
      <div class="lab">Notes on ${esc(name)}</div>
      ${
        noteEditing
          ? `<textarea data-f="note" placeholder="Deadlines, scholarships, campus vibe, gut feel…">${esc(note)}</textarea>
             <div class="drill-actions">
               <button class="btn small primary" data-savenote data-slug="${slug}">Save note</button>
               <button class="btn small ghost" data-cancelnote>Cancel</button>
             </div>`
          : `<div class="val ${note.trim() ? '' : 'empty-val'}">${note.trim() ? esc(note) : 'No notes yet.'}</div>
             <div class="drill-actions">
               <button class="btn small" data-editnote data-slug="${slug}">✎ ${note.trim() ? 'Edit note' : 'Add note'}</button>
             </div>`
      }
    </div>`;
}

/* ================= RENDER: TRAY ================= */
function renderTray() {
  const items = Object.entries(state.picks).map(([k, cat]) => {
    const [slug, subject] = k.split('|');
    const meta = META[slug] || { name: slug, country: '', flag: '' };
    return { slug, subject, cat, ...meta };
  });
  $('#trayCount').textContent = items.length;
  const body = $('#trayBody');
  if (!items.length) {
    body.innerHTML =
      '<div class="tray-empty">Nothing picked yet. Tap D (Dream), R (Reachable) or B (Backup) on any university to plan here — across all three subjects.</div>';
    return;
  }
  const groups = [
    ['dream', 'Dream'],
    ['reach', 'Reachable'],
    ['backup', 'Backup'],
  ];
  body.innerHTML =
    groups
      .map(([cat, title]) => {
        const g = items.filter((i) => i.cat === cat);
        if (!g.length) return '';
        return (
          `<div class="tray-group ${cat}"><span class="dot"></span>${title} · ${g.length}</div>` +
          g
            .map((it) => {
              const url = URLS[it.name];
              const nm = url
                ? `<a href="${url}" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline dotted;text-underline-offset:3px">${esc(it.name)}</a>`
                : esc(it.name);
              return `<div class="tray-item">
                <span>${it.flag} ${nm} <span style="opacity:.55;font-size:.75rem">· ${esc(it.country)}</span></span>
                <span style="display:flex;align-items:center;gap:8px"><span class="subj ${it.subject}">${SUBJ_LABEL[it.subject]}</span>
                <button data-research data-slug="${escAttr(it.slug)}" title="Open research page" aria-label="Research">🔬</button>
                <button data-remove="${escAttr(pickKey(it.slug, it.subject))}" aria-label="Remove">✕</button></span>
              </div>`;
            })
            .join('')
        );
      })
      .join('') + '<div class="tray-hint">Everything here is saved automatically.</div>';
}

/* ================= CONSENSUS ================= */
function renderConsensus() {
  const theNames = new Set(AH_THE.map((r) => r[1]));
  const both = AH_QS.filter((r) => theNames.has(r[1])).map((r) => r[1]);
  $('#consensus').innerHTML = both.map((n) => `<span class="chip">${esc(n)}</span>`).join('');
}

/* ================= RESEARCH PAGE ================= */
function setResearchStatus(kind) {
  const el = $('#rstatus');
  if (!el) return;
  if (kind === 'dirty') {
    el.textContent = 'Unsaved changes';
    el.classList.add('dirty');
  } else {
    el.textContent = 'All changes saved';
    el.classList.remove('dirty');
  }
}
function goHome() {
  location.hash = '#/';
}
function quickFactsHtml(slug) {
  const label = { ah: 'Arts & Humanities', psy: 'Psychology', med: 'Journalism / Media' };
  const rows = pickedSubjects(slug)
    .map(({ subject, category }) => {
      const d = state.details[detKey(slug, subject)] || {};
      const bits = [d.duration, d.tuition_intl, d.english_test].filter(Boolean).join(' · ');
      return `<div class="qrow"><span class="qsub">${label[subject]}</span> <span class="muted">(${category})</span>${
        bits ? ` — ${esc(bits)}` : ' — <span class="muted">no quick facts yet</span>'
      }</div>`;
    })
    .join('');
  return `<div class="rquick"><h3>Quick reference (from the list view)</h3>${rows || '<div class="qrow muted">—</div>'}</div>`;
}
function renderResearch(slug) {
  const wrap = $('#rwrap');
  const meta = META[slug] || { name: slug, country: '', flag: '' };
  if (!isPicked(slug)) {
    wrap.innerHTML = `<div class="rtop"><button class="rhome" data-rhome>← Back to list</button></div>
      <div class="rnotice"><b>${esc(meta.name)}</b> isn't in your shortlist yet. Mark it <b>D</b>ream, <b>R</b>eachable or <b>B</b>ackup first — the research page opens once a university is selected.</div>`;
    $('#rsavebar').style.display = 'none';
    return;
  }
  $('#rsavebar').style.display = 'flex';
  const r = state.research[slug] || {};
  const note = state.notes[slug] || '';
  const url = URLS[meta.name] || '';
  const badges = pickedSubjects(slug)
    .map(({ subject, category }) => `<span class="rbadge ${category}">${SUBJ_LABEL[subject]} · ${category}</span>`)
    .join('');
  const section = (name, cls, label, help, value) => `
    <div class="rsection">
      <label>${label}</label>
      <div class="help">${help}</div>
      <textarea class="${cls}" data-rf="${name}" placeholder="Type here…">${esc(value || '')}</textarea>
    </div>`;

  wrap.innerHTML = `
    <div class="rtop">
      <button class="rhome" data-rhome>← Back to list</button>
      ${url ? `<a class="rhome" href="${escAttr(url)}" target="_blank" rel="noopener">↗ Official site</a>` : ''}
    </div>
    <div class="rhead">
      <div class="flag">${meta.flag}</div>
      <h2>${esc(meta.name)}</h2>
      <div class="rmeta"><span>${esc(meta.country)}</span></div>
      <div class="rbadges">${badges}</div>
    </div>
    ${quickFactsHtml(slug)}
    ${section('course_requirement', '', 'Course requirement', 'The exact course she’s targeting and its specific prerequisites — required subjects, grades, admissions tests (e.g. Oxford History: A*AA, HAT, written work).', r.course_requirement)}
    ${section('profile_requirement', '', 'Profile requirement', 'What kind of applicant they want — extracurriculars, competitions, writing, work/volunteering; the story her application should tell.', r.profile_requirement)}
    ${section('type_of_asks', '', 'Type of asks', 'Everything the application asks for — essays/SOP, recommendations, tests (SAT/IELTS/LNAT/interview), portfolio, and the key deadlines.', r.type_of_asks)}
    ${section('research_log', 'log', 'Research log', 'Her ongoing workspace — links, open questions, to-dos, pros & cons, decisions.', r.research_log)}
    ${section('note', '', 'Notes', 'Quick notes (shared with the list view).', note)}
  `;
  setResearchStatus('saved');
  wrap.querySelectorAll('textarea').forEach((t) => t.addEventListener('input', () => setResearchStatus('dirty')));
}
function openResearch(slug) {
  currentResearchSlug = slug;
  document.body.classList.add('research-open');
  renderResearch(slug);
  window.scrollTo(0, 0);
}
function closeResearch() {
  currentResearchSlug = null;
  document.body.classList.remove('research-open');
}
function route() {
  const m = location.hash.match(/^#\/uni\/(.+)$/);
  if (m) openResearch(decodeURIComponent(m[1]));
  else closeResearch();
}

/* ================= ACTION SHEET (per university) ================= */
function findRow(subj, slug) {
  return datasetFor(subj).find((r) => slugify(r[1]) === slug);
}
// Re-render the list for a subject and, if its action sheet is open, the sheet too.
function rerender(subj) {
  render(subj);
  if (currentSheet && currentSheet.subj === subj) renderSheet(currentSheet.slug, currentSheet.subj);
}
function renderSheet(slug, subj) {
  const card = $('#sheetCard');
  const r = findRow(subj, slug);
  const meta = META[slug] || { name: slug, country: '', flag: '' };
  const name = r ? r[1] : meta.name;
  const country = r ? r[2] : meta.country;
  const flag = r ? r[3] : meta.flag;
  const rank = r ? r[0] : '';
  const score = r ? r[4] : null;
  const cat = state.picks[pickKey(slug, subj)] || '';
  const url = URLS[name] || '';
  const subjLabel = { ah: 'Arts & Humanities', psy: 'Psychology', med: 'Journalism / Media' }[subj];
  const hasPillars = subj === 'ah' && state.ah.src === 'the' && Array.isArray(r && r[5]);
  const pillars = hasPillars
    ? `<div class="sheet-pillars">${r[5]
        .map(
          (v, i) =>
            `<div class="pill"><div class="lab">${PILLAR_LABELS[i]}</div><div class="num">${v.toFixed(1)}</div><div class="mini"><i style="width:${v}%"></i></div></div>`
        )
        .join('')}</div>`
    : '';
  const ugNote = subj === 'med' ? ugBadge(r && r[5]) : '';
  const research = isPicked(slug)
    ? `<button class="btn primary block" data-research data-slug="${slug}">🔬 Open research page</button>`
    : `<div class="sheet-hint">Shortlist this university (above) to unlock its research page.</div>`;

  card.innerHTML = `
    <div class="sheet-handle"></div>
    <button class="sheet-close" data-sheetclose aria-label="Close">✕</button>
    <div class="sheet-head">
      <div class="sheet-flag">${flag}</div>
      <div>
        <div class="sheet-name">${esc(name)}</div>
        <div class="sheet-sub">${esc(country)} · ${subjLabel} · rank ${rank}${score != null ? ` · score ${score.toFixed(1)}` : ''}</div>
        ${url ? `<a class="sheet-link" href="${escAttr(url)}" target="_blank" rel="noopener">↗ Official site</a>` : ''}
      </div>
    </div>
    ${ugNote ? `<div class="badges" style="margin:10px 0 0">${ugNote}</div>` : ''}
    <div class="sheet-section">
      <div class="sheet-lab">Shortlist as</div>
      <div class="pick-select">
        <button class="pickbtn dream ${cat === 'dream' ? 'on' : ''}" data-cat="dream">Dream</button>
        <button class="pickbtn reach ${cat === 'reach' ? 'on' : ''}" data-cat="reach">Reachable</button>
        <button class="pickbtn backup ${cat === 'backup' ? 'on' : ''}" data-cat="backup">Backup</button>
      </div>
      ${cat ? '<div class="sheet-hint">Tap the highlighted one again to remove.</div>' : ''}
    </div>
    ${hasPillars ? `<div class="sheet-section"><div class="sheet-lab">Ranking breakdown (THE)</div>${pillars}</div>` : ''}
    <div class="sheet-section">
      <div class="sheet-lab">Details</div>
      <div class="drill sheet-drill">${drillHtml(slug, subj, name)}</div>
    </div>
    <div class="sheet-section">${research}</div>
  `;
}
function openSheet(slug, subj) {
  currentSheet = { slug, subj };
  editingKey = null;
  editingNote = null;
  renderSheet(slug, subj);
  $('#sheet').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  currentSheet = null;
  editingKey = null;
  editingNote = null;
  $('#sheet').classList.remove('show');
  document.body.style.overflow = '';
}

/* ================= UI: LOCK / MODAL / TOAST / SYNC ================= */
function updateLock() {
  const b = $('#lockBtn');
  b.innerHTML = state.key ? '🔓 <span class="st">Editing</span>' : '🔒 <span class="st">Locked</span>';
}
function openKeyModal() {
  $('#keyModal').classList.add('show');
  setTimeout(() => $('#keyInput').focus(), 50);
}
function closeKeyModal() {
  $('#keyModal').classList.remove('show');
  $('#keyInput').value = '';
}
function setOnline(v) {
  state.online = v;
  const s = $('#syncStatus');
  s.classList.toggle('on', v);
  s.classList.toggle('off', !v);
  s.querySelector('.txt').textContent = v ? 'Saved to cloud' : 'Offline — saved on device';
}
let toastT;
function toast(msg, err) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.toggle('err', !!err);
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ================= EVENTS ================= */
function bindEvents() {
  // Tabs
  $$('.tab').forEach((t) =>
    t.addEventListener('click', () => {
      $$('.tab').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      $$('.panel').forEach((p) => p.classList.remove('active'));
      $('#panel-' + t.dataset.tab).classList.add('active');
      // Hide the All/Picks toggle on the Notes tab.
      $('#viewRow').style.display = t.dataset.tab === 'notes' ? 'none' : 'flex';
    })
  );

  // View mode (All / My picks)
  $('#viewSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $('#viewSeg').querySelectorAll('button').forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    state.view = b.dataset.view;
    updateViewHint();
    ['ah', 'psy', 'med'].forEach(render);
  });

  // Source toggles (THE/QS)
  $$('.seg[data-for]').forEach((seg) =>
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      seg.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      const subj = seg.dataset.for;
      state[subj].src = b.dataset.src;
      render(subj);
    })
  );
  // UG filter (journalism)
  $$('.seg[data-ugfilter]').forEach((seg) =>
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      seg.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      state.med.ug = b.dataset.ug;
      render('med');
    })
  );
  $$('input.search').forEach((inp) =>
    inp.addEventListener('input', () => {
      state[inp.dataset.for].q = inp.value;
      render(inp.dataset.for);
    })
  );
  $$('select.country').forEach((sel) =>
    sel.addEventListener('change', () => {
      state[sel.dataset.for].country = sel.value;
      render(sel.dataset.for);
    })
  );

  // Delegated clicks. Rows open the action sheet; every action lives in the sheet.
  document.addEventListener('click', (e) => {
    // open the sheet by tapping a row
    const openRow = e.target.closest('.row[data-open]');
    if (openRow) {
      openSheet(openRow.dataset.slug, openRow.dataset.subj);
      return;
    }
    // pick selector (Dream / Reachable / Backup) inside the sheet
    const pb = e.target.closest('[data-cat]');
    if (pb && currentSheet) {
      const { slug, subj } = currentSheet;
      const cur = state.picks[pickKey(slug, subj)];
      savePick(slug, subj, cur === pb.dataset.cat ? null : pb.dataset.cat);
      return;
    }
    // open the research page (from the sheet or the tray)
    const rr = e.target.closest('[data-research]');
    if (rr) {
      closeSheet();
      location.hash = '#/uni/' + encodeURIComponent(rr.dataset.slug);
      return;
    }
    if (e.target.closest('[data-rhome]')) {
      goHome();
      return;
    }
    // detail + note editing — all within the open sheet
    const card = $('#sheetCard');
    const ed = e.target.closest('[data-edit]');
    if (ed && currentSheet) {
      if (!requireKey()) return;
      editingKey = detKey(currentSheet.slug, currentSheet.subj);
      renderSheet(currentSheet.slug, currentSheet.subj);
      return;
    }
    if (e.target.closest('[data-canceledit]') && currentSheet) {
      editingKey = null;
      renderSheet(currentSheet.slug, currentSheet.subj);
      return;
    }
    if (e.target.closest('[data-savedetail]') && currentSheet) {
      saveDetails(currentSheet.slug, currentSheet.subj, card);
      return;
    }
    const en = e.target.closest('[data-editnote]');
    if (en && currentSheet) {
      if (!requireKey()) return;
      editingNote = en.dataset.slug;
      renderSheet(currentSheet.slug, currentSheet.subj);
      return;
    }
    if (e.target.closest('[data-cancelnote]') && currentSheet) {
      editingNote = null;
      renderSheet(currentSheet.slug, currentSheet.subj);
      return;
    }
    const sn = e.target.closest('[data-savenote]');
    if (sn && currentSheet) {
      const ta = card.querySelector('[data-f="note"]');
      saveNote(sn.dataset.slug, ta.value, currentSheet.subj);
      return;
    }
    const rf = e.target.closest('[data-refresh]');
    if (rf) {
      window.open(rf.dataset.url, '_blank', 'noopener');
      toast('Opened the official page — Edit to update after checking');
      return;
    }
    // close the sheet
    if (e.target.closest('[data-sheetclose]')) {
      closeSheet();
      return;
    }
    // remove a pick from the tray
    const rem = e.target.closest('[data-remove]');
    if (rem) {
      const [slug, subject] = rem.dataset.remove.split('|');
      savePick(slug, subject, null);
      return;
    }
  });

  // Keyboard: open sheet on Enter/Space when a row is focused; Esc closes overlays.
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.row[data-open]')) {
      e.preventDefault();
      openSheet(e.target.dataset.slug, e.target.dataset.subj);
    }
    if (e.key === 'Escape' && currentSheet) closeSheet();
  });
  // Tap the backdrop to dismiss the sheet.
  $('#sheet').addEventListener('click', (e) => {
    if (e.target.id === 'sheet') closeSheet();
  });

  // Tray
  const tray = $('#tray');
  const toggleTray = () => {
    tray.classList.toggle('openT');
    $('#trayArrow').textContent = tray.classList.contains('openT') ? '▼ close' : '▲ open';
  };
  $('#trayHead').addEventListener('click', toggleTray);
  $('#trayHead').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTray();
    }
  });

  // Lock / passphrase modal
  $('#lockBtn').addEventListener('click', () => {
    if (state.key) {
      state.key = null;
      localStorage.removeItem(LS_PASS);
      updateLock();
      toast('Locked');
    } else {
      openKeyModal();
    }
  });
  $('#keySave').addEventListener('click', () => {
    const v = $('#keyInput').value.trim();
    if (!v) return;
    state.key = v;
    localStorage.setItem(LS_PASS, v);
    closeKeyModal();
    updateLock();
    toast('Unlocked — you can edit now');
  });
  $('#keyCancel').addEventListener('click', closeKeyModal);
  $('#keyInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('#keySave').click();
  });
  $('#keyModal').addEventListener('click', (e) => {
    if (e.target.id === 'keyModal') closeKeyModal();
  });

  // Research page: fixed save/back bar + hash routing
  $('#rsaveBtn').addEventListener('click', () => {
    if (currentResearchSlug) saveResearch(currentResearchSlug);
  });
  $('#rhomeBottom').addEventListener('click', goHome);
  window.addEventListener('hashchange', route);
}

/* ================= SETUP ================= */
function fillCountries(subj) {
  const sel = $(`select.country[data-for="${subj}"]`);
  const source = subj === 'ah' ? [...AH_THE, ...AH_QS] : subj === 'psy' ? [...PSY_QS, ...PSY_THE] : MED_QS;
  const all = [...new Set(source.map((r) => r[2]))].sort();
  sel.innerHTML = '<option value="">All countries</option>' + all.map((c) => `<option>${c}</option>`).join('');
}
function updateViewHint() {
  const n = Object.keys(state.picks).length;
  $('#viewHint').textContent =
    state.view === 'picks' ? `showing your ${n} pick${n === 1 ? '' : 's'}` : `${n} marked so far`;
}
function buildAll() {
  ['ah', 'psy', 'med'].forEach((s) => {
    fillCountries(s);
    render(s);
  });
  renderTray();
  updateViewHint();
}

async function init() {
  indexData();
  renderConsensus();
  updateLock();
  bindEvents();

  loadLocal(); // instant paint from cache
  buildAll();

  try {
    await loadFromServer();
    setOnline(true);
  } catch {
    setOnline(false); // running without a backend (or offline) — local cache still works
  }
  buildAll();
  route(); // honor a deep-link like #/uni/<slug> on load, and re-render an open page with fresh data
}

init();
