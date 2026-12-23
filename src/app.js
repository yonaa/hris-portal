{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fD = (s, y = true) => s ? pd(s).toLocaleDateString('en-GB', { weekday: undefined, day: 'numeric', month: 'short', ...(y ? { year: 'numeric' } : {}) }) : '—';
const fW = s => pd(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const grp = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const rp = n => 'Rp ' + grp(n);
const hm = m => m == null ? '—' : `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const ini = n => n.split(' ').slice(0, 2).map(w => w[0]).join('');
const plural = (n, w) => `${n} ${n === 1 ? w : w === 'person' ? 'people' : w + 's'}`;
const days = n => `${String(n).replace('.5', '½').replace(/^0½/, '½')} day${n === 1 ? '' : 's'}`;
const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const ICON = {
  home: '<path d="M3 11 12 4l9 7v9H4z"/><path d="M10 20v-6h4v6"/>', people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.5c2.3.2 3.9 1.6 4.5 4.5"/>',
  req: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>', me: '<circle cx="12" cy="9" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
  att: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>', news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5"/>',
  event: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 13.5l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.3z"/>', where: '<path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  life: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>', care: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12 10v5M9.5 12.5h5"/>',
  project: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/><path d="M3 12h18"/>', cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
  pay: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>', clockin: '<path d="M14 4h5v16h-5"/><path d="M3 12h11M10 8l4 4-4 4"/>', clockout: '<path d="M10 4H5v16h5"/><path d="M9 12h12M17 8l4 4-4 4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', back: '<path d="M20 12H4M11 5l-7 7 7 7"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>', filter: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', clip: '<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.5 17a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
  Office: '<path d="M9 21V4h7v17M3 21h18M9 10H5v11M16 9h3v12"/><path d="M12 8h1M12 12h1M12 16h1"/>', WFH: '<path d="M3 11 12 4l9 7v9H4z"/><path d="M10 20v-6h4v6"/>', Field: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M8 7v13M16 7v13"/>', leave: '<path d="M12 3v18M3 12a9 9 0 0 1 18 0z"/><path d="M12 21a2 2 0 0 0 4 0"/>', none: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  h1: '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20.5 9C20.5 15 12 20 12 20z"/><path d="m9 11.5 2.2 2.2L15.3 9.5"/>', h2: '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20.5 9C20.5 15 12 20 12 20z"/><path d="M12 9.5v3.2M12 15.3v.01"/>', h3: '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20.5 9C20.5 15 12 20 12 20z"/><path d="m10 10 4 4M14 10l-4 4"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.8 2.8L16 9.5"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16v.01"/>', id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.6-2.2 3-2.2s2.4.6 3 2.2M14.5 10H18M14.5 14H18"/>', drop: '<path d="M12 3s6.5 6.8 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.8 12 3 12 3z"/>', phone: '<path d="M5 3h4l2 5-2.5 1.7a12 12 0 0 0 5.8 5.8L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
};
const ic = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- state ---------- */
const KEY = 'kal-hris-v1';
const clone = x => JSON.parse(JSON.stringify(x));
const fresh = () => ({ v: 1, theme: '', as: ME, reqs: clone(REQ), clock: null, out: null, rsvp: Object.fromEntries(EVENTS.map(e => [e.id, e.rsvp])), ts: clone(TIMESHEET), read: [], show: false });
let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!(S && S.v === 1 && Array.isArray(S.reqs) && EM(S.as) && S.ts && S.rsvp)) S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
let undoSnap = null, pop = null, form = {}, flt = { q: '', dept: '', st: '', office: '' }, reqF = 'all', photo = null, cal = null, site = '', hist = false;
const snap = () => undoSnap = JSON.stringify(S);
const me = () => EM(S.as), isBoss = () => EMP.some(e => e.sup === S.as);
const team = id => EMP.filter(e => e.sup === id);
const R_ = id => S.reqs.find(r => r.id === id);

/* ---------- vocabulary: icon + word + colour ---------- */
const badge = (c, sym, t, title = '') => `<span class="badge st-${c}"${title ? ` title="${esc(title)}"` : ''}><b class="bi" aria-hidden="true">${sym}</b>${esc(t)}</span>`;
const RS = { pending: ['orange', '○', 'Waiting'], approved: ['green', '✓', 'Approved'], rejected: ['red', '✕', 'Rejected'], cancelled: ['grey', '–', 'Cancelled'] };
const rsB = s => badge(...RS[s]);
const KIND = { leave: 'Leave', expense: 'Expense', overtime: 'Overtime', claim: 'Medical claim', advance: 'Salary advance' };
const myToday = () => S.as === ME ? (S.clock ? { kind: 'in', ...S.clock, outM: S.out?.outM } : { kind: 'none' }) : todayOf(S.as);
const todayFor = id => id === ME ? (S.clock ? { kind: 'in', ...S.clock, outM: S.out?.outM } : { kind: 'none' }) : todayOf(id);
const where = id => { const a = todayFor(id); if (a.kind === 'leave') return ['purple', '◷', 'On leave'];
  if (a.kind !== 'in') return ['grey', '○', 'Not clocked in']; if (a.outM) return ['grey', '✓', 'Clocked out'];
  return a.type === 'WFH' ? ['blue', '⌂', 'Working from home'] : a.type === 'Field' ? ['indigo', '➜', 'In the field'] : ['green', '●', 'In office']; };
const lateBy = (id, a) => a.inM - OF(EM(id).office).shift[0];
const DAYST = a => { if (!a) return ['', '', '']; if (a.kind === 'leave') return ['purple', '◷', 'Leave']; if (a.kind === 'sick') return ['purple', '+', 'Sick'];
  if (a.kind !== 'in') return ['grey', '○', 'No record']; return a.late > 0 ? ['orange', '!', 'Late'] : a.type === 'WFH' ? ['blue', '⌂', 'WFH'] : ['green', '✓', 'On time']; };

/* ---------- helpers ---------- */
let tT;
const toast = (msg, undo) => { const el = $('#toast'); el.hidden = false; el.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button class="link" id="undo">Undo</button>' : ''}`; if (undo) $('#undo').onclick = () => { if (undoSnap) S = JSON.parse(undoSnap); undoSnap = null; save(); el.hidden = true; safe(); }; clearTimeout(tT); tT = setTimeout(() => el.hidden = true, 6000); };
const dlg = html => { const d = $('#dlg'); d.innerHTML = html; if (!d.open) d.showModal(); };
const closeX = '<button type="button" class="ghost" data-x aria-label="Close">✕</button>';
const applyTheme = () => { const th = S.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); document.body.classList.toggle('light', th === 'light'); };
const av = (e, cls = '') => `<span class="av ${cls}" style="--c:${e.color}" aria-hidden="true">${ini(e.n)}</span>`;
const pl = id => `<a class="lk" href="#p-${id}">${esc(EM(id).n)}</a>`;
const back = h => `<a class="ghost" href="#${h}" aria-label="Back">${ic('back')}</a>`;
const DEMO = `Demo data. ${esc(CO.short)}, its people, ID numbers, places and amounts are fictional. The demo clock is ${fW(TODAY_S)}, ${hm(NOW_MIN)}.`;
const page = (title, body, { backTo, right = '', cls = '' } = {}) => `<div class="ph"><span class="pl">${backTo ? back(backTo) : ''}</span><h1>${title}</h1><span class="pr">${right}</span></div><div class="bd ${cls}">${body}</div>`;
const kv = (k, v, i = '', half = false, extra = '') => `<div class="${i ? 'i' : ''} ${half ? 'half' : ''}"><dt>${i ? ic(i) : ''}${k}</dt><dd>${v}${extra}</dd></div>`;
/* form rows: small label over a plain value, chevron or icon at the right */
const selF = (name, label, opts, hint = '') => `<label class="field sel"><span>${label}</span><select name="${name}">${opts.map(([v, l, on]) => `<option value="${esc(v)}" ${on ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>${CHEV}${hint ? `<small class="muted">${hint}</small>` : ''}</label>`;
const txtF = (label, value, hint = '') => `<div class="field"><span>${label}</span><b class="v">${value}</b>${hint ? `<small class="muted">${hint}</small>` : ''}</div>`;
const fileF = (name, label, file) => `<label class="field file"><span>${label}</span><b class="v">${file ? 'Attached: ' + esc(file) : 'Add photo or PDF'}</b><small class="muted">Up to 10 MB</small>${ic('clip', 20)}<input type="file" name="${name}" accept="image/*,.pdf"></label>`;
const dateF = (name, label, v) => `<div class="field"><button type="button" class="frow" data-cal="${name}" data-m="${v.slice(0, 7)}" aria-expanded="${cal?.k === name}"><span>${label} </span><b class="v">${fD(v)}</b>${ic('cal', 20)}</button><input type="hidden" name="${name}" value="${v}"></div>`;
const calBox = (name, v, { min = '2026-01-01', max = '2027-12-31', five = false } = {}) => { if (cal?.k !== name) return '';
  const cols = five ? 5 : 7, first = pd(cal.m + '-01'), n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate(), pad = (first.getDay() + 6) % 7;
  const mv = k => iso(new Date(first.getFullYear(), first.getMonth() + k, 1)).slice(0, 7), nav = (m, l, s) => `<button type="button" class="ghost" data-cm="${m}" data-dir="${l}" aria-label="${l} month" ${m < min.slice(0, 7) || m > max.slice(0, 7) ? 'disabled' : ''}>${s}</button>`;
  return `<div class="calbox" role="group" aria-label="Choose a date"><div class="row">${nav(mv(-1), 'Previous', '‹')}<b class="grow" aria-live="polite">${first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b>${nav(mv(1), 'Next', '›')}</div><div class="cal" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].slice(0, cols).map(d => `<span>${d}</span>`).join('')}${'<i></i>'.repeat(pad < cols ? pad : 0)}${Array.from({ length: n }, (_, i) => `${cal.m}-${String(i + 1).padStart(2, '0')}`).filter(d => !five || dow(d) % 6).map(d => `<button type="button" class="dy" data-pick="${name}:${d}" aria-pressed="${d === v}" ${d < min || d > max ? 'disabled' : ''} aria-label="${fD(d)}${HOLIDAYS[d] ? ', ' + esc(HOLIDAYS[d]) : ''}">${+d.slice(8)}${HOLIDAYS[d] ? '<i aria-hidden="true">★</i>' : ''}</button>`).join('')}</div></div>`; };
/* own drawn map: an invented town, not to scale. One 400 × 800 drawing, cropped for the clock-in strip */
const SITES = { HQ: [170, 330], CKR: [275, 520], SBY: [250, 180], WFH: [130, 600], Field: [330, 400] };
const MAP = (() => { const q = rng(7), line = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  return `<rect width="400" height="800" class="land"/><path class="park" d="M20 420q50-40 90 0t-10 90q-70 20-80-90zM300 600q60-20 80 40t-50 70q-60-30-30-110zM200 60q50-20 60 20t-50 30z"/>
  <path class="rd" d="${line(16, i => { const x = i * 27 + q() * 10; return `M${x} 0q${q() * 50 - 25} 200 ${q() * 24 - 12} 400t${q() * 30 - 15} 400`; })}${line(30, i => { const y = i * 27 + q() * 12; return `M0 ${y}q100 ${q() * 40 - 20} 200 ${q() * 16 - 8}t200 ${q() * 30 - 15}`; })}"/>
  <path class="sea" d="M400 0v300q-40-30-46-90t-54-90q-30-50 10-120zM0 700q70-10 110 40t10 60H0z"/><path class="river" d="M354 210q-60 60-70 150t-120 170-60 210"/>
  <path class="rm" d="M-5 250q120 60 200 60t210 130M150-5q-30 200 30 330t90 200 0 280M-5 640q150-90 280-120t130-60"/><path class="rl" d="M-5 250q120 60 200 60t210 130M150-5q-30 200 30 330t90 200 0 280M-5 640q150-90 280-120t130-60"/>`; })();
const mapStrip = (k, label) => { const [x, y] = SITES[k]; return `<div class="strip" role="img" aria-label="Map: ${esc(label)}"><svg class="map" viewBox="${x - 90} ${y - 30} 180 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MAP}<circle class="zone" cx="${x}" cy="${y}" r="22"/></svg><span class="pin">${ic('where', 26)}</span><b>${esc(label)}</b></div>`; };
const yrs = s => { const a = pd(s), b = pd(TODAY_S); let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0); return `${Math.floor(m / 12)} yr ${m % 12} mo`; };
// first day off that still gives the 3 working days' notice annual leave needs
const noticeDay = () => { let d = addDays(TODAY_S, 1), n = 0; while (!isWorkday(d) || ++n < 3) d = addDays(d, 1); return d; };
const workdaysBetween = (a, b) => { const out = []; for (let d = a; d <= b; d = addDays(d, 1)) if (isWorkday(d)) out.push(d); return out; };
const bal = () => { const b = BALANCE.annual, pend = S.reqs.filter(r => r.by === S.as && r.kind === 'leave' && r.type === 'annual' && r.status === 'pending').reduce((a, r) => a + r.days, 0), used = (b.of[S.as] ?? b.used) + S.reqs.filter(r => r.by === S.as && r.kind === 'leave' && r.type === 'annual' && r.status === 'approved' && r.at > '2026-12-01').reduce((a, r) => a + r.days, 0);
  return { total: b.entitled + b.carried, used, pend, left: b.entitled + b.carried - used - pend }; };
const unread = () => inbox().filter(n => !S.read.includes(n.id)).length;
const inbox = () => { const out = [];
  if (isBoss()) S.reqs.filter(r => r.status === 'pending' && EM(r.by).sup === S.as).forEach(r => out.push({ id: 'a' + r.id, act: true, r, d: r.at, t: `${EM(r.by).n} asks for ${KIND[r.kind].toLowerCase()}`, x: reqLine(r) }));
  S.reqs.filter(r => r.by === S.as && r.status !== 'pending' && r.log.length > 1).forEach(r => out.push({ id: 'd' + r.id + r.status, r, d: r.log.at(-1)[0], t: `${KIND[r.kind]} ${r.status}`, x: r.log.at(-1)[1] }));
  NEWS.slice(0, 3).forEach(n => out.push({ id: 'n' + n.id, news: n, d: n.d, t: n.t, x: n.tag }));
  return out.sort((a, b) => (b.act ? 1 : 0) - (a.act ? 1 : 0) || b.d.localeCompare(a.d)); };
const reqLine = r => r.kind === 'leave' ? `${LT(r.type).n}, ${r.from === r.to ? fD(r.from, false) : `${fD(r.from, false)} – ${fD(r.to, false)}`} · ${days(r.days)}${r.part !== 'full' ? ` (${r.part})` : ''}`
  : r.kind === 'overtime' ? `${fD(r.date, false)} · ${plural(r.hours, 'hour')}` : r.kind === 'advance' ? `${rp(r.amount)} over ${plural(r.months, 'month')}` : `${r.cat} · ${rp(r.amount)}`;

/* ---------- shell ---------- */
const TABS = [['home', 'Home', 'home'], ['people', 'People', 'people'], ['requests', 'Request', 'req'], ['inbox', 'Inbox', 'inbox'], ['account', 'Account', 'me']];
const tabOf = r => r.startsWith('p-') ? 'people' : /^(r-|new-)/.test(r) || ['care', 'cash'].includes(r) ? 'requests' : ['payslips', 'life'].includes(r) ? 'account' : TABS.some(t => t[0] === r) ? r : 'home';
const shell = r => { applyDens(); const cur = tabOf(r), n = unread();
  const nav = TABS.map(([h, l, i]) => `<a href="#${h}" class="${cur === h ? 'on' : ''}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i)}<span>${l}</span>${h === 'inbox' && n ? `<b class="dotn" aria-label="${n} unread">${n}</b>` : ''}</a>`).join('');
  $('#top').innerHTML = `<a class="logo" href="#home"><b></b>${esc(CO.short)} People</a><p class="s muted">Viewing as <b class="strong">${esc(me().n)}</b> · ${S.as === ME ? 'Employee view' : 'Supervisor view'}</p><div class="ctl" role="menu" aria-label="Demo controls">${ctl()}</div><p class="demo">${DEMO}</p>`;
  $('#phone').classList.toggle('sub', /^(clock$|where$|new-)/.test(r));
  $('#tabbar').innerHTML = nav; };
/* demo-only controls: beside the phone on wide screens, behind the picture on Home and the sliders icon on Account everywhere */
const ctl = () => `<div class="over">View the demo as</div>${[ME, BOSS].map(id => `<button role="menuitemradio" aria-checked="${S.as === id}" data-as="${id}">${esc(EM(id).n)}<small>${esc(EM(id).title)}${id === BOSS ? ' · approves the team' : ''}</small></button>`).join('')}
  ${densMenu()}<div class="over">Theme</div>${[['', 'Follow system'], ['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => `<button role="menuitemradio" aria-checked="${S.theme === k}" data-theme="${k}">${l}</button>`).join('')}
  <button role="menuitem" data-act="about">About this demo</button><button role="menuitem" data-act="reset">Reset demo data<small>Can be undone for 6 seconds</small></button>`;
const ctlPop = face => `<div class="ddw"><button class="face" data-pop="as" aria-haspopup="true" aria-expanded="${pop === 'as'}" aria-label="Demo controls, viewing as ${esc(me().n)}">${face}${CHEV}</button>${pop === 'as' ? `<div class="pop" role="menu">${ctl()}</div>` : ''}</div>`;

/* ---------- Home ---------- */
const TILES = [['attendance', 'Attendance', 'att'], ['news', 'News', 'news'], ['events', 'Events', 'event'], ['where', 'Who’s where', 'where'], ['life', 'Benefits', 'life'], ['care', 'Medical', 'care'], ['project', 'Timesheet', 'project'], ['cash', 'Salary advance', 'cash']];
const home = () => { const e = me(), of = OF(e.office), a = myToday(), b = bal(), mine = S.reqs.filter(r => r.by === S.as).sort((x, y) => y.at.localeCompare(x.at)).slice(0, 3), nextHol = Object.entries(HOLIDAYS).filter(([d]) => d >= TODAY_S).sort()[0];
  const ev = EVENTS[0], tw = EMP.filter(x => x.sup === S.as);
  const card = a.kind === 'in' ? `<div class="clockst">${badge(...where(S.as))}<span>In at <b class="num">${hm(a.inM)}</b>${lateBy(S.as, a) > 0 ? ` <span class="warnt">· ${lateBy(S.as, a)} min late</span>` : ''}${a.outM ? ` · out at <b class="num">${hm(a.outM)}</b>` : ''}</span></div>` : `<p class="muted s c">Not clocked in yet. Your shift started at ${hm(of.shift[0])}.</p>`;
  return `<div class="hi"><h1>Good morning, <br>${esc(e.n)}</h1>${ctlPop(av(e, 'xl'))}</div><div class="bd">
  <section class="card shift"><p class="when">${ic('cal', 18)}<b>${fD(TODAY_S)}</b> <span class="num">(${hm(of.shift[0])} – ${hm(of.shift[1])})</span></p>
    ${S.as !== ME ? `<p class="muted s c">Clocking in is shown for ${esc(EM(ME).first)}’s view. Switch view from the picture above.</p>` : `<div class="clk">${a.kind === 'in' ? `<button disabled>${ic('clockin')} Clocked in</button><i></i><button data-act="clockout" ${a.outM ? 'disabled' : ''}>${ic('clockout')} ${a.outM ? 'Clocked out' : 'Clock out'}</button>` : `<a href="#clock">${ic('clockin')} Clock in</a><i></i><button disabled title="Clock in first">${ic('clockout')} Clock out</button>`}</div>`}
    ${card}</section>
  <nav class="tiles" aria-label="Shortcuts">${TILES.map(([h, l, i]) => `<a href="#${h}">${ic(i, 26)}<span>${l}</span></a>`).join('')}</nav>
  <div class="g2">
  <section class="card"><div class="head"><h2>Annual leave</h2><a class="lk" href="#new-leave">Request</a></div><p><b class="big num">${days(b.left)}</b> <span class="muted">left of ${b.total}</span></p><div class="track"><i style="width:${b.used / b.total * 100}%"></i><i class="pend" style="width:${b.pend / b.total * 100}%"></i></div><p class="s muted">${days(b.used)} used${b.pend ? `, ${days(b.pend)} waiting for approval` : ''}. ${nextHol ? `Next holiday: ${esc(nextHol[1])}, ${fD(nextHol[0], false)}.` : ''}</p></section>
  <section class="card"><div class="head"><h2>${tw.length ? 'Your team today' : 'Your requests'}</h2><a class="lk" href="#${tw.length ? 'where' : 'requests'}">See all</a></div>${tw.length ? `<ul class="list">${tw.map(x => `<li>${av(x)}<span class="grow">${pl(x.id)}<small class="muted">${esc(x.title)}</small></span>${badge(...where(x.id))}</li>`).join('')}</ul>`
    : mine.length ? `<ul class="list">${mine.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${KIND[r.kind]}</a><small class="muted">${esc(reqLine(r))}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">No requests yet.</p>'}</section></div>
  <a class="card evcard" href="#ev-${ev.id}"><span class="over">Next event · ${fD(ev.d, false)}</span><b>${esc(ev.n)}</b><span class="muted s">${S.rsvp[ev.id] === 'going' ? '✓ You are going' : 'Tap to see the agenda and RSVP'}</span></a><p class="demo">${DEMO}</p></div>`; };

/* ---------- Clock in ---------- */
const HEALTH = [['Healthy', 'green', 'h1'], ['Unwell', 'orange', 'h2'], ['Sick', 'red', 'h3']], FAM = [['Healthy', 'green', 'h1'], ['Symptoms', 'orange', 'h2'], ['Sick at home', 'red', 'h3']], WTYPE = [['Office', 'accent', 'Office'], ['WFH', 'accent', 'WFH', 'Home'], ['Field', 'accent', 'Field']];
const clockPage = () => { if (S.as !== ME) return page('Clock in', `<p class="muted">Switch to ${esc(EM(ME).n)}’s view to try clocking in.</p>`, { backTo: 'home' });
  if (S.clock) return page('Clock in', `<div class="note ok"><span>You clocked in at ${hm(S.clock.inM)}.</span></div>`, { backTo: 'home' });
  const e = me(), of = OF(e.office), f = form.clock ||= { type: 'Office', office: e.office, health: '', fam: '', note: '' };
  const zone = f.type === 'Office' ? (f.office === e.office ? [0, `40 m from ${OF(f.office).n}`] : [1, `You are at ${OF(f.office).short}, not your home office`]) : f.type === 'WFH' ? [2, 'Home address on file. The distance check is skipped.'] : [3, 'Outside every office zone. Say where you are.'];
  const sel = (k, label, opts) => `<div class="field"><span id="l-${k}">${label}</span><div class="pills" role="radiogroup" aria-labelledby="l-${k}">${opts.map(([v, c, i, l = v]) => `<button type="button" class="pill st-${c}" role="radio" aria-checked="${f[k] === v}" data-f="${k}:${v}" aria-label="${l}" title="${l}">${ic(i, 20)}${f[k] === v ? `<span>${l}</span>` : ''}</button>`).join('')}</div></div>`;
  const late = NOW_MIN - of.shift[0], miss = [!f.health && 'your health', !f.fam && 'family health', !photo && 'a photo', f.type === 'Field' && !f.note.trim() && 'where you are'].filter(Boolean);
  return page('Clock in', `<form class="fm" data-form="clock" novalidate>
  <p class="when">${ic('cal', 18)}<b>${fD(TODAY_S)}</b> <span class="num">(${hm(of.shift[0])} – ${hm(of.shift[1])})</span></p>${late > 0 ? `<p class="s c"><span class="warnt">Now ${hm(NOW_MIN)}, ${late} min after shift start</span></p>` : ''}
  ${f.type === 'Office' ? selF('office', 'Location', OFFICES.map(o => [o.id, o.n, f.office === o.id])) : txtF('Location', f.type === 'WFH' ? 'Home address on file' : 'In the field')}
  ${mapStrip(f.type === 'Office' ? f.office : f.type, f.type === 'Office' ? OF(f.office).short : f.type === 'WFH' ? 'Home' : 'Field visit')}
  ${f.type === 'Field' ? `<label class="field"><span>Where you are (required)</span><input name="note" value="${esc(f.note)}" placeholder="e.g. Distributor visit, Bekasi"></label>` : ''}
  ${sel('type', 'Working type', WTYPE)}${sel('health', 'Personal health condition', HEALTH)}
  ${f.health === 'Sick' ? `<div class="note w"><span>If you are sick, take sick leave instead of clocking in. <a class="lk" href="#new-leave" data-sick>Request sick leave</a></span></div>` : ''}
  ${sel('fam', 'Family health condition', FAM)}
  <div class="field"><span>Location zone</span><div class="pills">${[['green', 'ok', 'Inside zone'], ['orange', 'alert', 'Other office'], ['blue', 'WFH', 'At home'], ['indigo', 'Field', 'In the field']].map(([c, i, l], n) => `<span class="pill st-${c} ${n === zone[0] ? 'on' : ''}" ${n === zone[0] ? '' : 'aria-hidden="true"'}>${ic(i, 20)}${n === zone[0] ? `<span>${l}</span>` : ''}</span>`).join('')}</div><small class="muted">${esc(zone[1])}</small></div>
  ${photo ? `<div class="field"><span>Picture</span><div class="row">${av(e, 'lg')}<small class="grow muted">Taken at ${hm(NOW_MIN)}. The demo makes a stand-in picture.</small><button type="button" class="btn sm q" data-act="photo">Retake</button></div></div>` : ''}
  ${f.type === 'Field' ? '' : `<label class="field"><span>Note (optional)</span><input name="note" value="${esc(f.note)}" placeholder="Add a note"></label>`}
  <div class="wzb">${miss.length ? `<span class="s muted">Still needed: ${miss.join(', ')}</span>` : ''}${photo ? `<button class="btn" type="submit" ${miss.length ? 'aria-disabled="true"' : ''}>${ic('clockin', 18)} Clock in at ${hm(NOW_MIN)}</button>` : '<button type="button" class="btn" data-act="photo">Take picture</button>'}</div></form>`, { backTo: 'home' }); };

/* ---------- Attendance ---------- */
const attendance = () => { const id = S.as, recs = ATT[id].filter(a => a.d < TODAY_S).map(a => ({ ...a, late: a.kind === 'in' ? lateBy(id, a) : 0 })), by = Object.fromEntries(recs.map(a => [a.d, a]));
  const ins = recs.filter(a => a.kind === 'in'), late = ins.filter(a => a.late > 0), wfh = ins.filter(a => a.type === 'WFH'), avgIn = ins.length ? Math.round(ins.reduce((s, a) => s + a.inM, 0) / ins.length) : null;
  const month = '2026-12', first = pd(month + '-01'), pad = (first.getDay() + 6) % 7, nDays = 31;
  const cells = Array.from({ length: pad }, () => '<i></i>').concat(Array.from({ length: nDays }, (_, i) => { const d = `${month}-${String(i + 1).padStart(2, '0')}`, a = by[d], st = d === TODAY_S ? ['accent', '•', 'Today'] : HOLIDAYS[d] ? ['red', '★', HOLIDAYS[d]] : dow(d) % 6 === 0 ? ['', '', 'Weekend'] : d > TODAY_S ? ['', '', 'Upcoming'] : DAYST(a);
    return `<button class="cd st-${st[0]} ${d === TODAY_S ? 'today' : ''}" data-day="${d}" title="${esc(fD(d) + ': ' + st[2])}"><span class="num">${i + 1}</span><b aria-hidden="true">${st[1]}</b></button>`; })).join('');
  const weeks = []; ins.forEach(a => { const w = Math.floor((pd(a.d) - pd(DAYS[0])) / (7 * 864e5)); (weeks[w] ||= { o: 0, h: 0, d: a.d }); a.type === 'WFH' ? weeks[w].h++ : weeks[w].o++; });
  return page('Attendance', `<p class="muted">${esc(EM(id).n)} · last 6 weeks · shift ${hm(OF(EM(id).office).shift[0])}–${hm(OF(EM(id).office).shift[1])}</p>
  <div class="kpis">${[['Days worked', ins.length, ''], ['On time', Math.round((ins.length - late.length) / Math.max(1, ins.length) * 100) + '%', `${late.length} late`], ['Average in', hm(avgIn), 'clock-in time'], ['From home', wfh.length, 'days']].map(([l, v, x]) => `<div class="kpi" tabindex="-1"><span class="over">${l}</span><b class="num">${v}</b><span class="s muted">${x}</span></div>`).join('')}</div>
  <section class="card"><div class="head"><h2>December 2026</h2><div class="legend">${[['green', '✓', 'On time'], ['orange', '!', 'Late'], ['blue', '⌂', 'WFH'], ['purple', '◷', 'Leave or sick'], ['red', '★', 'Holiday']].map(([c, s, l]) => `<span class="st-${c}"><b class="bi">${s}</b>${l}</span>`).join('')}</div></div>
  <div class="cal"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>${cells}</div><p class="s muted">Tap a day for its times.</p></section>
  <section class="card"><h2>Office and home days per week</h2><div class="wkb">${weeks.filter(Boolean).map(w => `<div><span class="stk"><i class="o" style="height:${w.o * 18}px" title="${w.o} office"></i><i class="h" style="height:${w.h * 18}px" title="${w.h} home"></i></span><small>${fD(w.d, false)}</small></div>`).join('')}</div><div class="legend"><span><i class="sw o"></i>Office or field</span><span><i class="sw h"></i>Home</span></div></section>
  <section class="card"><h2>Recent days</h2><table class="tbl stack"><thead><tr><th>Day</th><th>Status</th><th>In</th><th>Out</th><th>Where</th></tr></thead><tbody>${recs.slice(-10).reverse().map(a => `<tr><td>${fW(a.d)}</td><td>${badge(...DAYST(a))}</td><td class="num">${a.kind === 'in' ? hm(a.inM) : '—'}${a.late > 0 ? ` <span class="warnt s">+${a.late}</span>` : ''}</td><td class="num">${hm(a.outM)}</td><td>${a.kind === 'in' ? a.type : esc(a.note || '')}</td></tr>`).join('')}</tbody></table></section>`, { backTo: 'home' }); };

/* ---------- People ---------- */
const people = () => { const q = flt.q.trim().toLowerCase(), list = EMP.filter(e => (!flt.dept || e.dept === flt.dept) && (!flt.office || e.office === flt.office) && (!flt.st || where(e.id)[2] === flt.st) && (!q || (e.n + ' ' + e.title + ' ' + e.dept).toLowerCase().includes(q)));
  const sts = ['In office', 'Working from home', 'In the field', 'On leave', 'Not clocked in'];
  const n = [flt.office, flt.st, flt.dept].filter(Boolean).length, grp3 = (k, label, opts) => `<div class="over" id="g-${k}">${label}</div><div class="chips" role="radiogroup" aria-labelledby="g-${k}">${opts.map(([v, l, x]) => `<button type="button" class="chip" role="radio" aria-checked="${flt[k] === v}" data-${k}="${v}">${l}${x == null ? '' : ` <small>${x}</small>`}</button>`).join('')}</div>`;
  const right = `<button class="ghost" data-act="srch" aria-label="Search people" aria-expanded="${!!(flt.s || flt.q)}">${ic('search')}</button><div class="ddw"><button class="ghost" data-pop="flt" aria-haspopup="true" aria-expanded="${pop === 'flt'}" aria-label="Filter people${n ? `, ${n} on` : ''}">${ic('filter')}${CHEV}${n ? `<b class="dotn">${n}</b>` : ''}</button>${pop === 'flt' ? `<div class="pop fpop" role="group" aria-label="Filters">
  ${grp3('office', 'Office', [['', 'All offices'], ...OFFICES.map(o => [o.id, esc(o.short)])])}${grp3('st', 'Status today', [['', 'Any status'], ...sts.map(s => [s, s, EMP.filter(e => where(e.id)[2] === s).length])])}${grp3('dept', 'Team', [['', 'All teams'], ...DEPTS.map(d => [d, esc(d)])])}
  <div class="row"><button class="btn sm" data-act="popx">Show ${plural(list.length, 'person')}</button>${n ? '<button class="btn sm q" data-act="clearppl">Clear</button>' : ''}</div></div>` : ''}</div>`;
  return page('People', `${flt.s || flt.q ? `<input class="search" type="search" placeholder="Name, role or team" aria-label="Search people" value="${esc(flt.q)}" data-in="q">` : ''}
  ${n || flt.q ? `<div class="chips scrollx" role="group" aria-label="Filters in use"><span class="s muted">${plural(list.length, 'person')}</span>${[['office', flt.office && OF(flt.office).short], ['st', flt.st], ['dept', flt.dept]].filter(x => x[1]).map(([k, l]) => `<button class="chip" data-${k}="" aria-label="Remove filter ${esc(l)}">${esc(l)} ✕</button>`).join('')}</div>` : ''}
  ${list.length ? `<div class="pgrid">${list.map(e => `<a class="pcard" href="#p-${e.id}">${av(e, 'lg')}<b>${esc(e.n)}</b><span class="s muted">${esc(e.title)}</span><span class="s muted">${esc(e.dept)} · ${esc(OF(e.office).short)}</span>${badge(...where(e.id))}</a>`).join('')}</div>` : `<div class="empty"><p class="strong">Nobody matches.</p><button class="btn sm q" data-act="clearppl">Clear filters</button></div>`}`, { right }); };
const person = id => { const e = EM(id); if (!e) return page('Not found', '<p>That person does not exist in this demo. Go back to People to search or filter all the employees.</p>', { backTo: 'people' });
  const a = todayFor(id), mineOrTeam = id === S.as || e.sup === S.as, last = ATT[id].filter(x => x.d < TODAY_S && x.kind === 'in').slice(-3).reverse(), tm = team(id);
  return page(esc(e.first), `${prof(e, `${badge(...where(id))}${a.kind === 'in' ? ` <span class="s muted">since ${hm(a.inM)}</span>` : ''}`)}
  <dl class="dl">${kv('Supervisor name', e.sup ? pl(e.sup) : '—')}${kv('Entity', `${esc(e.dept)} · ${esc(OF(e.office).n)}`)}</dl>
  ${mineOrTeam ? `<section class="lastatt"><h2 class="lab">Last attendance</h2><ul class="list">${last.map(x => `<li><span role="img" aria-label="${x.type === 'WFH' ? 'Home' : x.type}" title="${x.type === 'WFH' ? 'Home' : x.type}">${ic(x.type, 24)}</span><span role="img" class="st-${x.health === 'Healthy' ? 'green' : 'orange'} hc" aria-label="${x.health}" title="${x.health}">${ic(x.health === 'Healthy' ? 'h1' : 'h2', 24)}</span><span class="grow">${fD(x.d)}<small class="muted num">${hm(x.inM)} – ${hm(x.outM)}</small></span>${badge(...DAYST({ ...x, late: lateBy(id, x) }))}</li>`).join('')}</ul></section>` : '<p class="s muted">Attendance history is visible to the person and their supervisor only.</p>'}
  <dl class="dl">${kv('Phone', `<a class="lk" href="tel:${e.phone.replace(/-/g, '')}">${esc(e.phone)}</a>`, 'phone')}${kv('Employee ID', e.no, 'id')}${kv('Joined', `${fD(e.join)} · ${yrs(e.join)}`, 'cal')}</dl>
  ${tm.length ? `<section class="card"><h2>Team (${tm.length})</h2><ul class="list">${tm.map(x => `<li>${av(x)}<span class="grow">${pl(x.id)}<small class="muted">${esc(x.title)}</small></span>${badge(...where(x.id))}</li>`).join('')}</ul></section>` : ''}`, { backTo: 'people' }); };
const prof = (e, more = '') => `<section class="prof">${av(e, 'xl')}<div><p class="strong">${esc(e.n)}</p><p class="s"><a class="mail" href="mailto:${e.email}">${esc(e.email)}</a></p><p class="s">${esc(e.title)}</p>${more ? `<p class="more">${more}</p>` : ''}</div></section>`;

/* ---------- Requests ---------- */
const NEWREQ = [['leave', 'Leave', 'Annual, sick and other leave'], ['expense', 'Expense', 'Work costs with a receipt'], ['overtime', 'Overtime', 'Hours worked outside your shift'], ['claim', 'Medical claim', 'From your Rp 15 M yearly limit'], ['advance', 'Salary advance', 'Up to 30% of net pay']];
const requests = () => { const mine = S.reqs.filter(r => r.by === S.as).sort((a, b) => b.at.localeCompare(a.at)), list = mine.filter(r => reqF === 'all' || r.status === reqF);
  return page('Request', `<div class="chips scrollx" role="group" aria-label="Status">${['all', 'pending', 'approved', 'rejected', 'cancelled'].map(k => `<button class="chip" aria-pressed="${reqF === k}" data-rf="${k}">${k === 'all' ? 'All' : RS[k][2]}<span class="n">${k === 'all' ? mine.length : mine.filter(r => r.status === k).length}</span></button>`).join('')}</div>
  <div class="ddw"><button class="btn full" data-pop="new" aria-haspopup="true" aria-expanded="${pop === 'new'}">+ New request ${CHEV}</button>${pop === 'new' ? `<div class="pop full" role="menu">${NEWREQ.map(([k, l, x]) => `<a role="menuitem" href="#new-${k}">${l}<small>${x}</small></a>`).join('')}</div>` : ''}</div>
  ${list.length ? `<ul class="list card">${list.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${KIND[r.kind]}</a><small class="muted">${esc(reqLine(r))} · sent ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : `<div class="empty"><p class="strong">No requests here.</p><button class="btn sm q" data-rf="all">Show all</button></div>`}`); };
const reqPage = id => { const r = R_(id); if (!r) return page('Not found', '<p>That request does not exist in this demo. Go back to the request list to see everything you have sent.</p>', { backTo: 'requests' });
  const own = r.by === S.as, approver = EM(r.by).sup === S.as && r.status === 'pending';
  const rows = [['From', pl(r.by)], ['Type', KIND[r.kind] + (r.kind === 'leave' ? ` · ${LT(r.type).n}` : r.cat ? ` · ${esc(r.cat)}` : '')], ...(r.kind === 'leave' ? [['Dates', `${fD(r.from)}${r.to !== r.from ? ' – ' + fD(r.to) : ''}${r.part !== 'full' ? ` (${r.part})` : ''}`], ['Working days', days(r.days)], ['Covering', r.delegate ? pl(r.delegate) : '—']] : r.kind === 'overtime' ? [['Date', fD(r.date)], ['Hours', r.hours], ['Pay (estimate)', rp(r.hours * 48500)]] : r.kind === 'advance' ? [['Amount', rp(r.amount)], ['Repay', `${rp(Math.ceil(r.amount / r.months))} a month for ${plural(r.months, 'month')}`]] : [['Amount', rp(r.amount)], ['Receipt', esc(r.receipt || '—')]]), ['Reason', esc(r.reason)]];
  return page(`${KIND[r.kind]} ${esc(r.id)}`, `<section class="card"><div class="row" style="justify-content:space-between">${rsB(r.status)}<span class="s muted">Sent ${fD(r.at)}</span></div><dl class="dl" style="margin-top:12px">${rows.map(([k, v]) => kv(k, v)).join('')}</dl></section>
  <section class="card"><h2>History</h2><ul class="tl">${r.log.map(([d, t]) => `<li class="done"><span class="dt"></span><div><b>${esc(t)}</b><div class="s muted">${fD(d)}</div></div></li>`).join('')}${r.status === 'pending' ? `<li><span class="dt"></span><div><b>Waiting for ${esc(EM(EM(r.by).sup)?.n || 'People & Culture')}</b></div></li>` : ''}</ul></section>
  <div class="row wrap">${approver ? `<button class="btn" data-dec="${r.id}:approved">Approve</button><button class="btn dg" data-dec="${r.id}:rejected">Reject</button>` : ''}${own && r.status === 'pending' ? `<button class="btn q" data-cancel="${r.id}">Cancel request</button>` : ''}</div>`, { backTo: own ? 'requests' : 'inbox' }); };

const FORMS = {
  leave: () => { const f = form.leave ||= { type: 'annual', from: noticeDay(), to: noticeDay(), part: 'full', delegate: '', reason: '', letter: '' }, t = LT(f.type), b = bal();
    const wd = f.to >= f.from ? workdaysBetween(f.from, f.to) : [], n = wd.length === 1 && f.part !== 'full' ? .5 : wd.length, left = f.type === 'annual' ? b.left - n : null;
    const errs = [f.to < f.from && 'The end date is before the start date.', !wd.length && f.to >= f.from && 'Those dates have no working days.', f.type === 'annual' && left < 0 && `Only ${days(b.left)} of annual leave left. Shorten the dates or use unpaid leave.`, t.days && f.type !== 'annual' && n > t.days && `${t.n} is at most ${days(t.days)}.`, f.type === 'annual' && wd.length && workdaysBetween(addDays(TODAY_S, 1), wd[0]).length < 3 && 'Annual leave needs 3 working days’ notice; your supervisor may still approve it.', f.type === 'sick' && n >= 2 && !f.letter && 'Attach a doctor’s letter for 2 days or more.'].filter(Boolean);
    const block = errs.filter(x => !/notice/.test(x)), hols = f.to >= f.from ? Object.entries(HOLIDAYS).filter(([d]) => d >= f.from && d <= f.to) : [];
    const half = t.half && wd.length === 1, tm = (name, v) => half ? selF(name, 'Time', [['AM', 'AM', v === 'AM'], ['PM', 'PM', v === 'PM']]) : txtF('Time', v), past = S.reqs.filter(r => r.by === ME && r.kind === 'leave').sort((x, y) => y.at.localeCompare(x.at));
    return [`${selF('type', 'Type', LEAVE_TYPES.map(x => [x.id, x.n, f.type === x.id]), esc(t.note))}
    ${f.type === 'annual' ? txtF('Current leave balance', days(b.left), b.pend ? `${days(b.pend)} waiting for approval` : '') : ''}
    <div class="g2 tight">${dateF('from', 'From', f.from)}${tm('pf', half && f.part === 'afternoon' ? 'PM' : 'AM')}</div>${calBox('from', f.from, { five: true })}
    <div class="g2 tight">${dateF('to', 'To', f.to)}${tm('pt', half && f.part === 'morning' ? 'AM' : 'PM')}</div>${calBox('to', f.to, { five: true, min: f.from })}
    ${txtF(left != null ? 'Remaining leave balance' : 'Leave length', left != null ? (left < 0 ? '−' : '') + days(Math.abs(left)) : days(n), `${days(n)} of working time${hols.length ? `; ${hols.map(([d, l]) => `${fD(d, false)} is ${esc(l)}`).join(', ')}, not counted` : ''}`)}
    ${selF('delegate', 'Delegate to (optional)', [['', 'Nobody', !f.delegate], ...EMP.filter(x => x.dept === me().dept && x.id !== S.as).map(x => [x.id, x.n, f.delegate === x.id])])}
    ${f.type === 'sick' ? fileF('letter', `Doctor’s letter ${n >= 2 ? '(required)' : '(optional)'}`, f.letter) : ''}
    <label class="field"><span>Reason</span><input name="reason" value="${esc(f.reason)}" placeholder="Short reason for your supervisor"></label>
    <div class="field"><button type="button" class="frow" data-act="hist" aria-expanded="${hist}"><b class="v">Leave history</b>${CHEV}</button>${hist ? `<ul class="list">${past.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${esc(LT(r.type).n)}</a><small class="muted">${esc(reqLine(r))}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : ''}</div>`, errs, block, () => ({ kind: 'leave', type: f.type, from: f.from, to: f.to, part: wd.length === 1 ? f.part : 'full', days: n, delegate: f.delegate, reason: f.reason || '—', letter: f.letter })]; },
  expense: () => { const f = form.expense ||= { date: addDays(TODAY_S, -1), cat: 'Fuel & toll', amount: '', receipt: '', reason: '' }, lim = EXP_CATS[f.cat], amt = +String(f.amount).replace(/\D/g, '');
    const errs = [!amt && 'Enter the amount.', amt > lim && `Above the ${rp(lim)} limit for ${f.cat.toLowerCase()}; it needs a reason and may be cut.`, !f.receipt && 'Attach the receipt.'].filter(Boolean), block = errs.filter(x => !/limit/.test(x) || !f.reason.trim());
    return [`${dateF('date', 'Date', f.date)}${calBox('date', f.date, { max: TODAY_S })}
    <div class="g2 tight">${txtF('Currency', 'Rupiah (Rp)')}<label class="field"><span>Amount</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label></div>
    ${selF('cat', 'Type', Object.keys(EXP_CATS).map(c => [c, c, f.cat === c]), `Limit ${rp(lim)}`)}
    ${txtF('Bank account no.', 'Bank Nusantara Demo · ' + mask(me().bank.slice(-10)))}${fileF('receipt', 'Receipt', f.receipt)}
    <label class="field"><span>Note</span><input name="reason" value="${esc(f.reason)}" placeholder="What was it for"></label>`, errs, block, () => ({ kind: 'expense', cat: f.cat, amount: amt, receipt: f.receipt, reason: f.reason || '—' })]; },
  overtime: () => { const f = form.overtime ||= { date: addDays(TODAY_S, -1), hours: 2, reason: '' }, wk = isWorkday(f.date), max = wk ? 4 : 8;
    const errs = [f.date > TODAY_S && 'Overtime is asked for after it is worked.', (f.hours < 1 || f.hours > max) && `Between 1 and ${max} hours on a ${wk ? 'working day' : 'day off'}.`, !f.reason.trim() && 'Say what you worked on.'].filter(Boolean);
    return [`${dateF('date', 'Date worked', f.date)}${calBox('date', f.date, { max: TODAY_S })}
    <div class="g2 tight"><label class="field"><span>Hours</span><input type="number" name="hours" min="1" max="${max}" step="0.5" value="${f.hours}"></label>${txtF('Estimated pay', rp(f.hours * 48500))}</div>
    <p class="s muted">${wk ? 'Working day: up to 4 hours' : 'Day off: up to 8 hours'}. Paid at 1.5× the hourly rate (demo).</p>
    <label class="field"><span>Work done</span><input name="reason" value="${esc(f.reason)}" placeholder="What you worked on"></label>`, errs, errs, () => ({ kind: 'overtime', date: f.date, hours: +f.hours, reason: f.reason })]; },
  claim: () => { const f = form.claim ||= { cat: 'Outpatient', amount: '', receipt: '', reason: '' }, amt = +String(f.amount).replace(/\D/g, ''), left = CARE.limit - careUsed();
    const errs = [!amt && 'Enter the amount.', amt > left && `Only ${rp(left)} of your yearly limit is left.`, !f.receipt && 'Attach the invoice.'].filter(Boolean);
    return [`${selF('cat', 'Type', CARE.cats.map(c => [c, c, f.cat === c]))}
    ${txtF('Yearly limit left', rp(left), `of ${rp(CARE.limit)}`)}
    <div class="g2 tight">${txtF('Currency', 'Rupiah (Rp)')}<label class="field"><span>Amount</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label></div>
    ${fileF('receipt', 'Invoice', f.receipt)}
    <label class="field"><span>Note</span><input name="reason" value="${esc(f.reason)}" placeholder="Add a note"></label>`, errs, errs, () => ({ kind: 'claim', cat: f.cat, amount: amt, receipt: f.receipt, reason: f.reason || '—' })]; },
  advance: () => { const f = form.advance ||= { amount: '', months: 2, reason: '' }, amt = +String(f.amount).replace(/\D/g, ''), max = Math.floor(PAYSLIPS.at(-1).net * ADVANCE.maxShare / 100000) * 100000, open = S.reqs.find(r => r.by === S.as && r.kind === 'advance' && r.status !== 'rejected' && r.status !== 'cancelled');
    const errs = [open && `You already have ${open.id} (${RS[open.status][2].toLowerCase()}); one advance at a time.`, !amt && 'Enter the amount.', amt > max && `At most ${rp(max)} (30% of your last net pay).`, !f.reason.trim() && 'Add a short reason.'].filter(Boolean);
    return [`${txtF('You can borrow up to', rp(max), 'Repaid from your next 1–3 salaries')}
    <div class="g2 tight">${txtF('Currency', 'Rupiah (Rp)')}<label class="field"><span>Amount</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label></div>
    ${selF('months', 'Repay over', [1, 2, 3].map(m => [m, plural(m, 'month'), +f.months === m]), amt ? `${rp(Math.ceil(amt / f.months))} deducted each month` : '')}
    <label class="field"><span>Reason</span><input name="reason" value="${esc(f.reason)}" placeholder="Short reason"></label>`, errs, errs, () => ({ kind: 'advance', amount: amt, months: +f.months, reason: f.reason })]; },
};
const careUsed = () => CARE.used + S.reqs.filter(r => r.by === ME && r.kind === 'claim' && r.status === 'pending').reduce((a, r) => a + r.amount, 0);
let tried = false;
const newReq = k => { if (S.as !== ME) return page('New request', `<p class="muted">Switch to ${esc(EM(ME).n)}’s view to send requests.</p>`, { backTo: 'requests' });
  const [html, errs, block] = FORMS[k]();
  return page(`${KIND[k]} request`, `<form class="fm" data-form="req" data-k="${k}" novalidate>${html}
  <div class="wzb">${errs.length && (tried || errs.some(e => /Only|before|at most|At most|already|limit|notice|between/i.test(e))) ? `<div class="note ${block.length ? 'd' : 'w'}" role="status"><span>${errs.map(esc).join('<br>')}</span></div>` : ''}<button class="btn" type="submit">Send to ${esc(EM(BOSS).first)}</button></div></form>`, { backTo: 'requests' }); };

/* ---------- Inbox ---------- */
const inboxPage = () => { const items = inbox(), acts = items.filter(i => i.act), rest = items.filter(i => !i.act);
  return page('Inbox', `${isBoss() ? `<section class="card"><div class="head"><h2>Waiting for you</h2><span class="s muted">${plural(acts.length, 'request')}</span></div>${acts.length ? `<ul class="list">${acts.map(i => `<li class="wrapli">${av(EM(i.r.by))}<span class="grow"><a class="lk" href="#r-${i.r.id}">${esc(i.t)}</a><small class="muted">${esc(i.x)} · ${esc(i.r.reason)}</small></span><span class="row" style="gap:6px"><button class="btn sm" data-dec="${i.r.id}:approved">Approve</button><button class="btn sm dg" data-dec="${i.r.id}:rejected">Reject</button></span></li>`).join('')}</ul>` : '<p class="muted">All caught up.</p>'}</section>` : ''}
  <section class="card"><div class="head"><h2>Updates</h2>${rest.some(i => !S.read.includes(i.id)) ? '<button class="lk" data-act="readall">Mark all read</button>' : ''}</div><ul class="list">${rest.map(i => `<li class="${S.read.includes(i.id) ? '' : 'unread'}"><span class="grow">${i.news ? `<button class="lk" data-news="${i.news.id}" data-rd="${i.id}">${esc(i.t)}</button>` : `<a class="lk" href="#r-${i.r.id}" data-rd="${i.id}">${esc(i.t)}</a>`}<small class="muted">${esc(i.x)} · ${fD(i.d, false)}</small></span>${i.r ? rsB(i.r.status) : `<span class="badge">${esc(i.x)}</span>`}</li>`).join('')}</ul></section>`); };

/* ---------- Account ---------- */
const mask = (v, keep = 4) => S.show ? v : '•••• ' + v.slice(-keep);
const account = () => { const e = me(), b = bal();
  return page('Personal information', `${prof(e)}
  <dl class="dl">${kv('Employee ID', e.no)}${kv('Employment type', `${e.type} · grade ${e.grade}`)}${kv('Join date', fD(e.join))}${kv('Years in service', yrs(e.join))}</dl>
  <dl class="dl">${kv('KTP', mask(e.ktp), 'id', false, `<button class="btn sm q" data-act="reveal" aria-pressed="${S.show}">${ic('eye', 16)} ${S.show ? 'Hide numbers' : 'Show numbers'}</button>`)}
  ${kv('Gender', e.gender, 'me', true)}${kv('Blood type', e.blood, 'drop', true)}${kv('BPJS Ketenagakerjaan', mask(e.bpjs), 'life')}${kv('Born', esc(e.born), 'cal')}${kv('Salary account', S.show ? esc(e.bank) : 'Bank Nusantara Demo · ' + mask(e.bank.slice(-10)), 'cash')}${kv('Phone', esc(e.phone), 'phone')}${kv('Supervisor', e.sup ? pl(e.sup) : '—', 'people')}${kv('Entity', `${esc(e.dept)} · ${esc(OF(e.office).n)}`, 'Office')}</dl>
  <p class="s muted">Numbers are hidden on screen until you choose to show them. To change them, contact People &amp; Culture.</p>
  <section class="card"><h2>Leave balances</h2><ul class="list"><li><span class="grow">Annual leave<small class="muted">${b.total} days incl. ${BALANCE.annual.carried} carried over (use by 31 Mar)</small></span><b class="num">${days(b.left)} left</b></li><li><span class="grow">Marriage leave</span><b class="num">3 days</b></li><li><span class="grow">Bereavement leave</span><b class="num">2 days</b></li><li><span class="grow">Sick leave<small class="muted">No fixed limit; letter for 2+ days</small></span><b class="num">—</b></li></ul></section>
  <nav class="tiles small"><a href="#payslips">${ic('pay', 24)}<span>Payslips</span></a><a href="#life">${ic('life', 24)}<span>Benefits</span></a><a href="#attendance">${ic('att', 24)}<span>Attendance</span></a><a href="#requests">${ic('req', 24)}<span>Requests</span></a></nav>`, { right: ctlPop(ic('gear')) }); };
const payslips = () => page('Payslips', `<ul class="list card">${PAYSLIPS.slice().reverse().map(p => `<li><span class="grow"><button class="lk" data-slip="${p.m}">${pd(p.m + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</button><small class="muted">Paid ${fD(p.paid)}</small></span><b class="num">${rp(p.net)}</b></li>`).join('')}</ul>`, { backTo: 'account' });
const slipDlg = m => { const p = PAYSLIPS.find(x => x.m === m), rows = [['Basic salary', p.basic], ['Fixed allowances', p.allow], ['Overtime', p.ot], ['BPJS Ketenagakerjaan (2%)', -p.bpjsK], ['BPJS Kesehatan (1%)', -p.bpjsH], ['Income tax (PPh 21)', -p.pph]];
  dlg(`<div class="head"><div><span class="over">Payslip · demo</span><h2>${pd(m + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2></div>${closeX}</div><table class="tbl"><tbody>${rows.map(([k, v]) => `<tr><td>${k}</td><td class="num r ${v < 0 ? 'muted' : ''}">${v < 0 ? '− ' : ''}${rp(Math.abs(v))}</td></tr>`).join('')}<tr><td class="strong">Take-home pay</td><td class="num r strong">${rp(p.net)}</td></tr></tbody></table><p class="s muted">Paid to ${esc(me().bank.split(' · ')[0])} on ${fD(p.paid)}.</p><div class="row"><button class="btn q" data-x>Close</button></div>`); };

/* ---------- Home tiles ---------- */
const newsPage = () => page('News', `<ul class="list card">${NEWS.map(n => `<li><span class="grow"><button class="lk" data-news="${n.id}">${esc(n.t)}</button><small class="muted">${fD(n.d, false)}</small></span><span class="badge">${esc(n.tag)}</span></li>`).join('')}</ul>`, { backTo: 'home' });
const newsDlg = id => { const n = NEWS.find(x => x.id === id); dlg(`<div class="head"><div><span class="over">${esc(n.tag)} · ${fD(n.d)}</span><h2>${esc(n.t)}</h2></div>${closeX}</div><p>${esc(n.b)}</p><div class="row"><button class="btn q" data-x>Close</button></div>`); };
const eventsPage = () => page('Events', `<div class="col">${EVENTS.map(ev => `<a class="card evcard" href="#ev-${ev.id}"><span class="over">${fD(ev.d)} · ${esc(ev.place)}</span><b>${esc(ev.n)}</b><span class="s">${S.rsvp[ev.id] === 'going' ? badge('green', '✓', 'Going') : S.rsvp[ev.id] === 'no' ? badge('grey', '–', 'Not going') : badge('orange', '○', 'Not answered')}</span></a>`).join('')}</div>`, { backTo: 'home' });
const eventPage = id => { const ev = EVENTS.find(x => x.id === id); if (!ev) return page('Not found', '', { backTo: 'events' }); const e = me(), r = S.rsvp[id];
  return page(esc(ev.n), `<section class="card"><p class="over" style="margin:0">${fD(ev.d)} · ${esc(ev.place)}</p><p class="strong">${esc(ev.theme)}</p><p>${esc(ev.about)}</p>
  <div class="row wrap" style="gap:8px"><span class="strong">Will you come?</span><div class="sg" role="radiogroup">${[['going', 'Going'], ['no', 'Not going']].map(([k, l]) => `<button role="radio" aria-pressed="${r === k}" aria-checked="${r === k}" data-rsvp="${id}:${k}">${l}</button>`).join('')}</div></div></section>
  ${ev.level ? `<section class="card prof">${av(e, 'lg')}<div class="grow"><p class="strong" style="margin:0">${esc(e.n)} · ${esc(e.dept)} team</p><p class="s muted" style="margin:0">Level <b>${ev.level}</b> · <b class="num">${ev.points + (r === 'going' ? 25 : 0)}</b> points · ${esc(ev.next)}</p><div class="track" style="margin-top:8px"><i style="width:${Math.min(100, (ev.points + (r === 'going' ? 25 : 0)) / 3)}%"></i></div><p class="s muted" style="margin:4px 0 0">Saying you are going earns 25 points.</p></div></section>` : ''}
  <section class="card"><h2>Agenda</h2><ul class="tl">${ev.agenda.map(([t, n, p]) => `<li><span class="dt"></span><div><b><span class="num">${t}</span> · ${esc(n)}</b><div class="s muted">${esc(p)}</div></div></li>`).join('')}</ul></section>`, { backTo: 'events' }); };
const wherePage = () => { const groups = [['In office', 'green'], ['Working from home', 'blue'], ['In the field', 'indigo'], ['On leave', 'purple'], ['Not clocked in', 'grey']];
  const of = OF(site), ppl = EMP.filter(e => !site || e.office === site), IC = { 'In office': ['Office', 'Office'], 'Working from home': ['WFH', 'Home'], 'In the field': ['Field', 'Field'], 'On leave': ['leave', 'Leave'], 'Not clocked in': ['none', 'Not in'] };
  const cnt = o => EMP.filter(e => !o || e.office === o).length;
  return page('Who’s where', `<svg class="map" viewBox="0 0 400 800" preserveAspectRatio="none" aria-hidden="true">${MAP}</svg>
  ${[['Old Harbour', 70, 33], ['Garden Quarter', 26, 57], ['East Fields', 80, 78], ['Mill Bank', 40, 82]].map(([t, x, y]) => `<span class="area" aria-hidden="true" style="left:${x}%;top:${y}%">${t}</span>`).join('')}
  ${OFFICES.map(o => `<button class="mpin ${site === o.id ? 'on' : ''}" style="left:${SITES[o.id][0] / 4}%;top:${SITES[o.id][1] / 8}%" data-site="${site === o.id ? '' : o.id}" data-pinof="${o.id}" aria-pressed="${site === o.id}" aria-label="${esc(o.short)}, ${plural(cnt(o.id), 'person')}">${ic('where', 30)}<span>${esc(o.short)} <b>${cnt(o.id)}</b></span></button>`).join('')}
  <nav class="rail" aria-label="Sites">${[['', 'All', 'where'], ...OFFICES.map(o => [o.id, o.id, 'Office'])].map(([id, l, i]) => `<button data-site="${id}" aria-pressed="${site === id}" aria-label="${id ? esc(OF(id).short) : 'All sites'}, ${plural(cnt(id), 'person')}">${ic(i)}<small>${l}</small><b>${cnt(id)}</b></button>`).join('')}</nav>
  <div class="cnts" role="group" aria-label="Status today at ${hm(NOW_MIN)}">${groups.map(([g, c]) => { const n = ppl.filter(e => where(e.id)[2] === g).length; return `<button class="st-${c}" data-wh="${site}|${g}" aria-label="${g}: ${n}" title="${g}">${ic(IC[g][0])}<small>${IC[g][1]}</small><b class="num">${n}</b></button>`; }).join('')}</div>
  <p class="mcap"><b>${of ? esc(of.n) : 'All sites'}</b><span class="s muted">${plural(ppl.length, 'person')} at ${hm(NOW_MIN)}${of ? ` · shift from ${hm(of.shift[0])}` : ''}. Tap a count to see who. Drawing, not to scale.</span></p>`, { backTo: 'home', cls: 'mapbd' }); };
const lifePage = () => page('Benefits', `<ul class="list card">${BENEFITS.map(([t, x]) => `<li><span class="grow"><b>${esc(t)}</b><small class="muted">${esc(x)}</small></span></li>`).join('')}</ul><p class="s muted">Medical costs outside BPJS go through <a class="lk" href="#care">Medical claims</a>.</p>`, { backTo: 'home' });
const carePage = () => { const used = careUsed(), claims = S.reqs.filter(r => r.by === S.as && r.kind === 'claim');
  return page('Medical claims', `<section class="card"><div class="head"><h2>Yearly limit</h2><a class="btn sm" href="#new-claim">+ New claim</a></div><p><b class="big num">${rp(CARE.limit - used)}</b> <span class="muted">left of ${rp(CARE.limit)}</span></p><div class="track"><i style="width:${used / CARE.limit * 100}%"></i></div><p class="s muted">Resets 1 January. Covers you, your spouse and up to 3 children.</p></section>
  <section class="card"><h2>Your claims</h2>${claims.length ? `<ul class="list">${claims.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${esc(r.cat)}</a><small class="muted">${rp(r.amount)} · ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">No claims this year.</p>'}</section>`, { backTo: 'home' }); };
const cashPage = () => { const adv = S.reqs.filter(r => r.by === S.as && r.kind === 'advance'), max = Math.floor(PAYSLIPS.at(-1).net * ADVANCE.maxShare / 100000) * 100000;
  return page('Salary advance', `<section class="card"><p>Borrow up to <b>${rp(max)}</b> (30% of your last take-home pay) and repay it from your next 1–3 salaries. No interest.</p><a class="btn" href="#new-advance">Request an advance</a></section>
  <section class="card"><h2>Your advances</h2>${adv.length ? `<ul class="list">${adv.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${rp(r.amount)}</a><small class="muted">${plural(r.months, 'month')} · ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">None yet.</p>'}</section>`, { backTo: 'home' }); };
const projectPage = () => { const tot = d => PROJECTS.reduce((a, p) => a + (+S.ts[p.id][d] || 0), 0), all = WEEK.reduce((a, _, i) => a + tot(i), 0), target = WEEK.filter(isWorkday).length * 8;
  return page('Timesheet', `<p class="muted">Week of ${fD(WEEK[0], false)}. ${all} of ${target} hours logged (holidays not counted).</p><div class="track"><i style="width:${Math.min(100, all / target * 100)}%"></i></div>
  <section class="card"><table class="tbl ts"><thead><tr><th>Project</th>${WEEK.map(d => `<th class="r">${fW(d).replace(/ \w+$/, '')}${HOLIDAYS[d] ? ' ★' : ''}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>
  ${PROJECTS.map(p => `<tr><td><b>${esc(p.n)}</b><div class="s muted">${p.code}</div></td>${WEEK.map((d, i) => `<td class="r"><input class="hrs" type="number" min="0" max="12" step="0.5" value="${S.ts[p.id][i] || ''}" data-ts="${p.id}:${i}" aria-label="${esc(p.n)}, ${fW(d)}" ${HOLIDAYS[d] || d > TODAY_S ? 'disabled' : ''}></td>`).join('')}<td class="r num">${S.ts[p.id].reduce((a, b) => a + (+b || 0), 0)}</td></tr>`).join('')}
  <tr><td class="strong">Total</td>${WEEK.map((d, i) => `<td class="r num ${tot(i) > 0 && tot(i) < 8 && isWorkday(d) && d < TODAY_S ? 'warnt' : ''}">${tot(i)}</td>`).join('')}<td class="r num strong">${all}</td></tr></tbody></table></section><p class="s muted">Future days and holidays (★) are locked. Hours save as you type.</p>`, { backTo: 'home' }); };

/* ---------- router ---------- */
const route = () => location.hash.slice(1) || 'home';
const view = r => { if (r.startsWith('p-')) return person(r.slice(2)); if (r.startsWith('r-')) return reqPage(r.slice(2)); if (r.startsWith('ev-')) return eventPage(r.slice(3)); if (r.startsWith('new-') && FORMS[r.slice(4)]) return newReq(r.slice(4));
  return ({ home, clock: clockPage, attendance, people, requests, inbox: inboxPage, account, payslips, news: newsPage, events: eventsPage, where: wherePage, life: lifePage, care: carePage, cash: cashPage, project: projectPage }[r] || home)(); };
const labelCells = () => $$('.stack td:not([data-l])').forEach(c => { c.dataset.l = c.closest('table').tHead?.rows[0].cells[c.cellIndex]?.textContent || ''; });
const render = () => { applyTheme(); const r = route(), a = document.activeElement, host = a?.closest?.('#top,#phone'), at = a?.tagName === 'BUTTON' && [...a.attributes].filter(x => /^data-/.test(x.name)).map(x => `[${x.name}="${x.value}"]`).join(''), y = $('.pop')?.scrollTop;
  shell(r); $('#view').innerHTML = view(r); labelCells(); save();
  if (y) { const p = $('.pop'); if (p) p.scrollTop = y; }
  if (at && host) $(`#${host.id} ${at}`)?.focus({ preventScroll: true }); }; // a redraw keeps the keyboard where it was
const safe = () => { try { render(); } catch (e) { console.error(e); $('#view').innerHTML = `<div class="note d"><span>Something went wrong: ${esc(e.message)}. <button class="link" data-act="reset">Reset demo data</button></span></div>`; } };
const keepFocus = fn => { const a = document.activeElement, n = a?.name, d = a?.dataset?.ts, i = a?.dataset?.in, pos = a?.selectionStart; fn(); const el = n ? $(`[name="${n}"]`) : d ? $(`[data-ts="${d}"]`) : i ? $(`[data-in="${i}"]`) : null; if (el) { el.focus(); try { if (pos != null) el.setSelectionRange(pos, pos); } catch (e) { } } };

// Leaving a field redraws the form. Hold that while the mouse is down, or the button being pressed is replaced and its click is lost.
let press = false, held = null;
const settle = fn => { if (press) held = fn; else fn(); };
document.addEventListener('mousedown', () => { press = true; }, true);
document.addEventListener('mouseup', () => setTimeout(() => { press = false; const f = held; held = null; f?.(); }, 0), true);

const decide = (id, st, why = '') => { const r = R_(id); snap(); r.status = st; r.log.push([TODAY_S, `${st === 'approved' ? 'Approved' : 'Rejected'} by ${me().n}${why ? ': ' + why : ''}`]); save(); if ($('#dlg').open) $('#dlg').close(); safe(); toast(`${EM(r.by).first}’s ${KIND[r.kind].toLowerCase()} ${st}.`, true); };
document.addEventListener('click', e => {
  const t = e.target, b = t.closest('button,a'), d = b?.dataset || {};
  if (pop && !t.closest('.pop') && d.pop !== pop) { pop = null; if (!b) return safe(); }
  if (!b || b.disabled) return;
  if (d.rd && !S.read.includes(d.rd)) { S.read.push(d.rd); save(); }
  if (b.hasAttribute('data-sick')) { form.leave = { type: 'sick', from: TODAY_S, to: TODAY_S, part: 'full', delegate: '', reason: 'Unwell', letter: '' }; return; }
  if (b.hasAttribute('data-x')) return $('#dlg').close();
  if (d.pop) { pop = pop === d.pop ? null : d.pop; return safe(); }
  if (d.as) { S.as = d.as; pop = null; form = {}; safe(); return toast(`Now viewing as ${EM(d.as).n}.`); }
  if (d.theme != null) { S.theme = d.theme; pop = null; return safe(); }
  if (d.f) { const [k, v] = d.f.split(':'), fk = route() === 'clock' ? 'clock' : route().slice(4); form[fk][k] = v; return safe(); }
  if (d.office != null) { flt.office = d.office; return safe(); }
  if (d.st != null) { flt.st = d.st; return safe(); }
  if (d.dept != null) { flt.dept = d.dept; return safe(); }
  if (d.site != null) { site = d.site; return safe(); }
  if (d.cal) { cal = cal?.k === d.cal ? null : { k: d.cal, m: d.m }; return safe(); }
  if (d.cm) { cal.m = d.cm; safe(); return $(`[data-dir="${d.dir}"]:not([disabled])`)?.focus({ preventScroll: true }); }
  if (d.pick) { const [k, v] = d.pick.split(':'), i = $(`#view input[name="${k}"]`); cal = null; i.value = v; i.dispatchEvent(new Event('change', { bubbles: true })); return $(`[data-cal="${k}"]`)?.focus({ preventScroll: true }); }
  if (d.wh) { const [o, g] = d.wh.split('|'); flt = { q: '', dept: '', st: g, office: o }; location.hash = 'people'; return; }
  if (d.rf) { reqF = d.rf; return safe(); }
  if (d.day) { const a = ATT[S.as].find(x => x.d === d.day), st = HOLIDAYS[d.day] ? ['red', '★', HOLIDAYS[d.day]] : DAYST(a && { ...a, late: a.kind === 'in' ? lateBy(S.as, a) : 0 });
    return dlg(`<div class="head"><h2>${fW(d.day)}</h2>${closeX}</div>${badge(...st)}${a && a.kind === 'in' ? `<dl class="dl" style="margin-top:12px"><dt>In</dt><dd class="num">${hm(a.inM)}</dd><dt>Out</dt><dd class="num">${hm(a.outM)}</dd><dt>Where</dt><dd>${a.type} · ${a.zone} zone</dd><dt>Health</dt><dd>${a.health}</dd></dl>` : `<p class="muted">${esc(a?.note || (d.day > TODAY_S ? 'Not yet.' : 'No attendance on this day.'))}</p>`}<div class="row"><button class="btn q" data-x>Close</button></div>`); }
  if (d.dec) { const [id, st] = d.dec.split(':'); if (st === 'approved') return decide(id, st);
    return dlg(`<div class="head"><h2>Reject ${id}</h2>${closeX}</div><form class="col" data-form="reject" data-id="${id}"><label class="field"><span>Reason (sent to ${esc(EM(R_(id).by).first)})</span><textarea name="why" rows="3" required></textarea></label><div class="row"><button class="btn dg" type="submit">Reject</button><button type="button" class="btn q" data-x>Keep</button></div></form>`); }
  if (d.cancel) { const r = R_(d.cancel); snap(); r.status = 'cancelled'; r.log.push([TODAY_S, 'Cancelled by you']); save(); safe(); return toast(`${r.id} cancelled.`, true); }
  if (d.slip) return slipDlg(d.slip);
  if (d.news) { if (!S.read.includes('n' + d.news)) { S.read.push('n' + d.news); save(); safe(); } return newsDlg(d.news); }
  if (d.rsvp) { const [id, v] = d.rsvp.split(':'); snap(); S.rsvp[id] = v; save(); safe(); return toast(v === 'going' ? 'See you there. 25 points added.' : 'Answer saved.', true); }
  const a = d.act;
  if (a === 'photo') { photo = true; return safe(); }
  if (a === 'clockout') { const of = OF(me().office), outM = Math.max(of.shift[1] + 12, S.clock.inM + 60);
    return dlg(`<div class="head"><h2>Clock out</h2>${closeX}</div><p>The demo clock jumps to the end of your shift: <b class="num">${hm(outM)}</b>. You worked <b>${hm(outM - S.clock.inM)}</b> hours.</p><div class="row"><button class="btn" data-act="clockout2" data-m="${outM}">Clock out at ${hm(outM)}</button><button class="btn q" data-x>Not yet</button></div>`); }
  if (a === 'clockout2') { snap(); S.out = { outM: +d.m }; save(); $('#dlg').close(); safe(); return toast(`Clocked out at ${hm(+d.m)}.`, true); }
  if (a === 'srch') { flt.s = !(flt.s || flt.q); if (!flt.s) flt.q = ''; safe(); return $('[data-in=q]')?.focus(); }
  if (a === 'popx') { pop = null; safe(); return $('[data-pop=flt]')?.focus(); }
  if (a === 'hist') { hist = !hist; return safe(); }
  if (a === 'about') { pop = null; safe(); return dlg(`<div class="head"><h2>About this demo</h2>${closeX}</div><p>${DEMO}</p><p class="muted">A phone app for HR self-service. Everything you change stays in this browser; nothing is sent anywhere.</p><div class="row"><button class="btn q" data-x>Close</button></div>`); }
  if (a === 'clearppl') { flt = { q: '', dept: '', st: '', office: '' }; return safe(); }
  if (a === 'reveal') { S.show = !S.show; return safe(); }
  if (a === 'readall') { inbox().forEach(i => S.read.includes(i.id) || i.act || S.read.push(i.id)); save(); return safe(); }
  if (a === 'reset') { snap(); const th = S.theme; S = fresh(); S.theme = th; form = {}; photo = null; pop = null; save(); safe(); return toast('Demo data reset.', true); }
});
document.addEventListener('submit', e => { const f = e.target, k = f.dataset.form; if (!k) return; e.preventDefault();
  if (k === 'reject') { const why = f.elements.why.value.trim(); if (!why) return f.elements.why.focus(); return decide(f.dataset.id, 'rejected', why); }
  if (k === 'clock') { const c = form.clock; if (!c.health || !c.fam || !photo || (c.type === 'Field' && !c.note.trim())) { safe(); return toast('Fill in the missing items first.'); }
    const zone = c.type === 'Office' ? 'Inside' : 'Outside'; snap(); S.clock = { inM: NOW_MIN, type: c.type, office: c.office, health: c.health, fam: c.fam, zone, note: c.note }; save();
    const late = NOW_MIN - OF(me().office).shift[0]; location.hash = 'home';
    return dlg(`<div class="head"><h2>You’re clocked in</h2>${closeX}</div><p class="big num">${hm(NOW_MIN)}</p><dl class="dl"><dt>Where</dt><dd>${c.type === 'Office' ? esc(OF(c.office).n) : c.type === 'WFH' ? 'Home' : esc(c.note)}</dd><dt>Zone</dt><dd>${zone}</dd><dt>Health</dt><dd>${c.health}; at home: ${c.fam.toLowerCase()}</dd></dl>${late > 0 ? `<div class="note w"><span>${late} minutes after shift start. It shows as late on your attendance.</span></div>` : ''}<div class="row"><button class="btn" data-x>Done</button><button class="btn q" data-act="undoclock">Undo</button></div>`); }
  if (k === 'req') { const kind = f.dataset.k, [, errs, block, make] = FORMS[kind](); tried = true;
    if (block.length) { safe(); return; }
    snap(); const id = 'RQ-' + (2700 + S.reqs.length); S.reqs.push({ id, by: S.as, at: TODAY_S, ...make(), status: 'pending', log: [[TODAY_S, 'Sent']] }); delete form[kind]; tried = false; save(); location.hash = 'r-' + id; toast(`${KIND[kind]} sent to ${EM(BOSS).n}.`, true); }
});
document.addEventListener('click', e => { if (e.target.closest('[data-act="undoclock"]')) { S.clock = null; S.out = null; photo = null; save(); $('#dlg').close(); safe(); } });
document.addEventListener('change', e => { const t = e.target, r = route();
  if (t.dataset.ts) { const [p, i] = t.dataset.ts.split(':'); S.ts[p][i] = Math.max(0, Math.min(12, +t.value || 0)); save(); return settle(() => keepFocus(safe)); }
  const fk = r === 'clock' ? 'clock' : r.startsWith('new-') ? r.slice(4) : null; if (!fk || !form[fk] || !t.name) return;
  form[fk][t.name] = t.type === 'file' ? (t.files[0]?.name || '') : t.value;
  if (t.name === 'pf') form.leave.part = t.value === 'PM' ? 'afternoon' : form.leave.part === 'afternoon' ? 'full' : form.leave.part;
  if (t.name === 'pt') form.leave.part = t.value === 'AM' ? 'morning' : form.leave.part === 'morning' ? 'full' : form.leave.part;
  if (fk === 'leave' && t.name === 'from' && form.leave.to < t.value) form.leave.to = t.value;
  if (fk === 'leave' && t.name === 'type' && !LT(t.value).half) form.leave.part = 'full';
  settle(() => keepFocus(safe)); });
let qT;
document.addEventListener('input', e => { const t = e.target;
  if (t.dataset.in === 'q') { clearTimeout(qT); qT = setTimeout(() => { flt.q = t.value; keepFocus(safe); }, 200); return; }
  const r = route(), fk = r === 'clock' ? 'clock' : r.startsWith('new-') ? r.slice(4) : null; if (fk && form[fk] && t.name && t.type !== 'file' && t.type !== 'date') form[fk][t.name] = t.value; });
document.addEventListener('focusout', e => { const t = e.target; if (t.name && ['amount', 'hours', 'reason', 'note'].includes(t.name) && /^(new-|clock)/.test(route())) setTimeout(() => { if (!document.activeElement || document.activeElement === document.body || !$('#view').contains(document.activeElement)) settle(safe); }, 0); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { pop = null; safe(); } });
addEventListener('hashchange', () => { pop = null; cal = null; hist = false; tried = false; if ($('#dlg').open && !/^home$/.test(route())) $('#dlg').close(); safe(); const v = $('#view'); v.scrollTop = 0; v.focus({ preventScroll: true }); });
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { if (!S.theme) safe(); }); } catch (e) { }
safe();
}
