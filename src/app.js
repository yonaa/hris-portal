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
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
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
};
const ic = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- state ---------- */
const KEY = 'kal-hris-v1';
const clone = x => JSON.parse(JSON.stringify(x));
const fresh = () => ({ v: 1, theme: '', as: ME, reqs: clone(REQ), clock: null, out: null, rsvp: Object.fromEntries(EVENTS.map(e => [e.id, e.rsvp])), ts: clone(TIMESHEET), read: [], show: false });
let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!(S && S.v === 1 && Array.isArray(S.reqs) && EM(S.as) && S.ts && S.rsvp)) S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
let undoSnap = null, pop = null, form = {}, flt = { q: '', dept: '', st: '', office: '' }, reqF = 'all', photo = null;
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
const back = (h, label = 'Back') => `<a class="back" href="#${h}" aria-label="${label}">← <span>${label}</span></a>`;
const page = (title, body, { backTo, right = '' } = {}) => `<div class="ph">${backTo ? back(...[].concat(backTo)) : ''}<h1>${title}</h1>${right}</div>${body}<p class="demo">Demo data. ${esc(CO.short)}, its people, ID numbers, places and amounts are fictional. The demo clock is ${fW(TODAY_S)}, ${hm(NOW_MIN)}.</p>`;
const yrs = s => { const a = pd(s), b = pd(TODAY_S); let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0); return `${Math.floor(m / 12)} yr ${m % 12} mo`; };
const workdaysBetween = (a, b) => { const out = []; for (let d = a; d <= b; d = addDays(d, 1)) if (isWorkday(d)) out.push(d); return out; };
const bal = () => { const b = BALANCE.annual, pend = S.reqs.filter(r => r.by === ME && r.kind === 'leave' && r.type === 'annual' && r.status === 'pending').reduce((a, r) => a + r.days, 0), used = b.used + S.reqs.filter(r => r.by === ME && r.kind === 'leave' && r.type === 'annual' && r.status === 'approved' && r.at > '2026-12-01').reduce((a, r) => a + r.days, 0);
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
const TABS = [['home', 'Home', 'home'], ['people', 'People', 'people'], ['requests', 'Requests', 'req'], ['inbox', 'Inbox', 'inbox'], ['account', 'Account', 'me']];
const tabOf = r => r.startsWith('p-') ? 'people' : /^(r-|new-)/.test(r) || ['care', 'cash'].includes(r) ? 'requests' : ['payslips', 'life'].includes(r) ? 'account' : TABS.some(t => t[0] === r) ? r : 'home';
const shell = r => { applyDens(); const cur = tabOf(r), n = unread();
  const nav = TABS.map(([h, l, i]) => `<a href="#${h}" class="${cur === h ? 'on' : ''}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i)}<span>${l}</span>${h === 'inbox' && n ? `<b class="dotn" aria-label="${n} unread">${n}</b>` : ''}</a>`).join('');
  $('#top').innerHTML = `<a class="logo" href="#home"><b></b>${esc(CO.short)} People</a><nav class="topnav" aria-label="Main">${nav}</nav><span class="sp"></span>
  <div class="ddw"><button class="dd" data-pop="as" aria-haspopup="true" aria-expanded="${pop === 'as'}">${av(me())}<span class="who"><b>${esc(me().first)}</b><small>${S.as === ME ? 'Employee view' : 'Supervisor view'}</small></span>${CHEV}</button>${pop === 'as' ? `<div class="pop" role="menu">
  <div class="over" style="padding:8px 12px">View the demo as</div>${[ME, BOSS].map(id => `<button role="menuitemradio" aria-checked="${S.as === id}" data-as="${id}">${esc(EM(id).n)}<small>${esc(EM(id).title)}${id === BOSS ? ' · approves the team' : ''}</small></button>`).join('')}
  ${densMenu()}<div class="over" style="padding:6px 12px">Theme</div>${[['', 'Follow system'], ['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => `<button role="menuitemradio" aria-checked="${S.theme === k}" data-theme="${k}">${l}</button>`).join('')}
  <button role="menuitem" data-act="reset">Reset demo data<small>Can be undone for 6 seconds</small></button></div>` : ''}</div>`;
  $('#tabbar').innerHTML = nav; };

/* ---------- Home ---------- */
const TILES = [['attendance', 'Attendance', 'att'], ['news', 'News', 'news'], ['events', 'Events', 'event'], ['where', 'Who’s where', 'where'], ['life', 'Benefits', 'life'], ['care', 'Medical', 'care'], ['project', 'Timesheet', 'project'], ['cash', 'Salary advance', 'cash']];
const home = () => { const e = me(), of = OF(e.office), a = myToday(), b = bal(), mine = S.reqs.filter(r => r.by === S.as).sort((x, y) => y.at.localeCompare(x.at)).slice(0, 3), nextHol = Object.entries(HOLIDAYS).filter(([d]) => d >= TODAY_S).sort()[0];
  const ev = EVENTS[0], tw = EMP.filter(x => x.sup === S.as);
  const card = a.kind === 'in' ? `<div class="clockst">${badge(...where(S.as))}<span>In at <b class="num">${hm(a.inM)}</b>${lateBy(S.as, a) > 0 ? ` <span class="warnt">· ${lateBy(S.as, a)} min late</span>` : ''}${a.outM ? ` · out at <b class="num">${hm(a.outM)}</b>` : ''}</span></div>` : `<p class="muted s" style="margin:0">Not clocked in yet. Your shift started at ${hm(of.shift[0])}.</p>`;
  return page(`Good morning, ${esc(e.first)}`, `
  <section class="card shift"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><span class="strong">${fW(TODAY_S)} <span class="muted num">(${hm(of.shift[0])}–${hm(of.shift[1])})</span></span><span class="muted s">${esc(of.short)}</span></div>
    ${card}
    <div class="row two">${S.as !== ME ? `<p class="muted s">Clocking in is shown for ${esc(EM(ME).first)}’s view. Switch view from the top-right menu.</p>` : a.kind === 'in' ? `<button class="btn q" disabled>${ic('clockin', 18)} Clocked in</button><button class="btn" data-act="clockout" ${a.outM ? 'disabled' : ''}>${ic('clockout', 18)} ${a.outM ? 'Clocked out' : 'Clock out'}</button>` : `<a class="btn" href="#clock">${ic('clockin', 18)} Clock in</a><button class="btn q" disabled title="Clock in first">${ic('clockout', 18)} Clock out</button>`}</div></section>
  <nav class="tiles" aria-label="Shortcuts">${TILES.map(([h, l, i]) => `<a href="#${h}">${ic(i, 26)}<span>${l}</span></a>`).join('')}</nav>
  <div class="g2">
  <section class="card"><div class="head"><h2>Annual leave</h2><a class="lk" href="#new-leave">Request</a></div><p><b class="big num">${days(b.left)}</b> <span class="muted">left of ${b.total}</span></p><div class="track"><i style="width:${b.used / b.total * 100}%"></i><i class="pend" style="width:${b.pend / b.total * 100}%"></i></div><p class="s muted">${days(b.used)} used${b.pend ? `, ${days(b.pend)} waiting for approval` : ''}. ${nextHol ? `Next holiday: ${esc(nextHol[1])}, ${fD(nextHol[0], false)}.` : ''}</p></section>
  <section class="card"><div class="head"><h2>${tw.length ? 'Your team today' : 'Your requests'}</h2><a class="lk" href="#${tw.length ? 'where' : 'requests'}">See all</a></div>${tw.length ? `<ul class="list">${tw.map(x => `<li>${av(x)}<span class="grow">${pl(x.id)}<small class="muted">${esc(x.title)}</small></span>${badge(...where(x.id))}</li>`).join('')}</ul>`
    : mine.length ? `<ul class="list">${mine.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${KIND[r.kind]}</a><small class="muted">${esc(reqLine(r))}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">No requests yet.</p>'}</section></div>
  <a class="card evcard" href="#ev-${ev.id}"><span class="over">Next event · ${fD(ev.d, false)}</span><b>${esc(ev.n)}</b><span class="muted s">${S.rsvp[ev.id] === 'going' ? '✓ You are going' : 'Tap to see the agenda and RSVP'}</span></a>`); };

/* ---------- Clock in ---------- */
const HEALTH = [['Healthy', 'green', '✓'], ['Unwell', 'orange', '!'], ['Sick', 'red', '✕']], FAM = [['Healthy', 'green', '✓'], ['Symptoms', 'orange', '!'], ['Sick at home', 'red', '✕']];
const clockPage = () => { if (S.as !== ME) return page('Clock in', `<p class="muted">Switch to ${esc(EM(ME).n)}’s view to try clocking in.</p>`, { backTo: 'home' });
  if (S.clock) return page('Clock in', `<div class="note ok"><span>You clocked in at ${hm(S.clock.inM)}.</span></div>`, { backTo: 'home' });
  const e = me(), of = OF(e.office), f = form.clock ||= { type: 'Office', office: e.office, health: '', fam: '', note: '' };
  const zone = f.type === 'Office' ? (f.office === e.office ? ['green', '✓', `Inside the zone · 40 m from ${OF(f.office).n}`] : ['orange', '!', `Inside ${OF(f.office).short}, not your home office`]) : f.type === 'WFH' ? ['blue', '⌂', 'Home address on file · 3.1 km check skipped for WFH'] : ['indigo', '➜', 'Outside office zones · add where you are'];
  const sel = (k, opts) => `<div class="chips" role="radiogroup">${opts.map(([v, c, s]) => `<button type="button" class="chip pick st-${c}" role="radio" aria-checked="${f[k] === v}" data-f="${k}:${v}"><b class="bi" aria-hidden="true">${s}</b>${v}</button>`).join('')}</div>`;
  const late = NOW_MIN - of.shift[0], miss = [!f.health && 'your health', !f.fam && 'family health', !photo && 'a photo', f.type === 'Field' && !f.note.trim() && 'where you are'].filter(Boolean);
  return page('Clock in', `<form class="col card" data-form="clock" novalidate>
  <p class="strong" style="margin:0">${fW(TODAY_S)} · now ${hm(NOW_MIN)} ${late > 0 ? `<span class="warnt s">· ${late} min after shift start</span>` : ''}</p>
  <div class="field"><span>Working type</span><div class="sg" role="radiogroup">${['Office', 'WFH', 'Field'].map(t => `<button type="button" role="radio" aria-pressed="${f.type === t}" aria-checked="${f.type === t}" data-f="type:${t}">${t === 'WFH' ? 'Home' : t}</button>`).join('')}</div></div>
  ${f.type === 'Office' ? `<label class="field"><span>Office</span><select name="office">${OFFICES.map(o => `<option value="${o.id}" ${f.office === o.id ? 'selected' : ''}>${esc(o.n)}</option>`).join('')}</select></label>` : ''}
  <div class="field"><span>Location zone</span>${badge(...zone)}</div>
  <div class="field"><span>How are you today?</span>${sel('health', HEALTH)}</div>
  ${f.health === 'Sick' ? `<div class="note w"><span>If you are sick, take sick leave instead of clocking in. <a class="lk" href="#new-leave" data-sick>Request sick leave</a></span></div>` : ''}
  <div class="field"><span>Anyone at home unwell?</span>${sel('fam', FAM)}</div>
  <label class="field"><span>Note ${f.type === 'Field' ? '(required for field work)' : '(optional)'}</span><input name="note" value="${esc(f.note)}" placeholder="${f.type === 'Field' ? 'e.g. Distributor visit, Bekasi' : ''}"></label>
  <div class="field"><span>Photo</span><div class="row" style="gap:12px">${photo ? `<span class="selfie">${av(e, 'lg')}<small class="num">${hm(NOW_MIN)}</small></span><button type="button" class="btn sm q" data-act="photo">Retake</button>` : '<button type="button" class="btn sm" data-act="photo">Take photo</button><span class="s muted">The demo makes a stand-in photo.</span>'}</div></div>
  <div class="wzb"><button class="btn" type="submit" ${miss.length ? 'aria-disabled="true"' : ''}>${ic('clockin', 18)} Clock in at ${hm(NOW_MIN)}</button>${miss.length ? `<span class="s muted">Still needed: ${miss.join(', ')}</span>` : ''}</div></form>`, { backTo: 'home' }); };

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
  return page('People', `<div class="row wrap" style="gap:10px"><input class="search" type="search" placeholder="Search name, role or team" aria-label="Search people" value="${esc(flt.q)}" data-in="q">
  <div class="ddw"><button class="dd" data-pop="office" aria-haspopup="true" aria-expanded="${pop === 'office'}">${flt.office ? esc(OF(flt.office).short) : 'All offices'} ${CHEV}</button>${pop === 'office' ? `<div class="pop" role="menu"><button role="menuitemradio" aria-checked="${!flt.office}" data-office="">All offices</button>${OFFICES.map(o => `<button role="menuitemradio" aria-checked="${flt.office === o.id}" data-office="${o.id}">${esc(o.short)}</button>`).join('')}</div>` : ''}</div>
  <div class="ddw"><button class="dd" data-pop="st" aria-haspopup="true" aria-expanded="${pop === 'st'}">${flt.st || 'Any status'} ${CHEV}</button>${pop === 'st' ? `<div class="pop" role="menu"><button role="menuitemradio" aria-checked="${!flt.st}" data-st="">Any status</button>${sts.map(s => `<button role="menuitemradio" aria-checked="${flt.st === s}" data-st="${s}">${s}<small>${EMP.filter(e => where(e.id)[2] === s).length} people</small></button>`).join('')}</div>` : ''}</div></div>
  <div class="chips scrollx" role="group" aria-label="Team"><button class="chip" aria-pressed="${!flt.dept}" data-dept="">All</button>${DEPTS.map(d => `<button class="chip" aria-pressed="${flt.dept === d}" data-dept="${d}">${d}</button>`).join('')}</div>
  <p class="s muted">${plural(list.length, 'person')}</p>
  ${list.length ? `<div class="pgrid">${list.map(e => `<a class="pcard" href="#p-${e.id}">${av(e, 'lg')}<b>${esc(e.n)}</b><span class="s muted">${esc(e.title)}</span><span class="s muted">${esc(e.dept)} · ${esc(OF(e.office).short)}</span>${badge(...where(e.id))}</a>`).join('')}</div>` : `<div class="empty"><p class="strong">Nobody matches.</p><button class="btn sm q" data-act="clearppl">Clear filters</button></div>`}`); };
const person = id => { const e = EM(id); if (!e) return page('Not found', '<p>That person does not exist in the demo.</p>', { backTo: 'people' });
  const a = todayFor(id), mineOrTeam = id === S.as || e.sup === S.as, last = ATT[id].filter(x => x.d < TODAY_S && x.kind === 'in').slice(-3).reverse(), tm = team(id);
  return page(esc(e.n), `<section class="card prof">${av(e, 'lg')}<div><p class="strong" style="margin:0">${esc(e.title)}</p><p class="muted s" style="margin:0">${esc(e.dept)} · ${esc(OF(e.office).n)}</p><div class="row wrap" style="gap:8px;margin-top:8px">${badge(...where(id))}${a.kind === 'in' ? `<span class="s muted">since ${hm(a.inM)}</span>` : ''}</div></div></section>
  <section class="card"><dl class="dl"><dt>Email</dt><dd><a class="lk" href="mailto:${e.email}">${esc(e.email)}</a></dd><dt>Phone</dt><dd><a class="lk" href="tel:${e.phone.replace(/-/g, '')}">${esc(e.phone)}</a></dd><dt>Supervisor</dt><dd>${e.sup ? pl(e.sup) : '—'}</dd><dt>Employee ID</dt><dd class="num">${e.no}</dd><dt>Joined</dt><dd>${fD(e.join)} · ${yrs(e.join)}</dd></dl></section>
  ${tm.length ? `<section class="card"><h2>Team (${tm.length})</h2><ul class="list">${tm.map(x => `<li>${av(x)}<span class="grow">${pl(x.id)}<small class="muted">${esc(x.title)}</small></span>${badge(...where(x.id))}</li>`).join('')}</ul></section>` : ''}
  ${mineOrTeam ? `<section class="card"><h2>Last attendance</h2><ul class="list">${last.map(x => `<li><span class="grow">${fW(x.d)}</span><span class="num">${hm(x.inM)}–${hm(x.outM)}</span>${badge(...DAYST({ ...x, late: lateBy(id, x) }))}</li>`).join('')}</ul></section>` : '<p class="s muted">Attendance history is visible to the person and their supervisor only.</p>'}`, { backTo: 'people' }); };

/* ---------- Requests ---------- */
const NEWREQ = [['leave', 'Leave', 'Annual, sick and other leave'], ['expense', 'Expense', 'Work costs with a receipt'], ['overtime', 'Overtime', 'Hours worked outside your shift'], ['claim', 'Medical claim', 'From your Rp 15 M yearly limit'], ['advance', 'Salary advance', 'Up to 30% of net pay']];
const requests = () => { const mine = S.reqs.filter(r => r.by === S.as).sort((a, b) => b.at.localeCompare(a.at)), list = mine.filter(r => reqF === 'all' || r.status === reqF);
  return page('Requests', `<div class="row wrap" style="justify-content:space-between;gap:10px"><div class="chips" role="group">${['all', 'pending', 'approved', 'rejected', 'cancelled'].map(k => `<button class="chip" aria-pressed="${reqF === k}" data-rf="${k}">${k === 'all' ? 'All' : RS[k][2]}<span class="n">${k === 'all' ? mine.length : mine.filter(r => r.status === k).length}</span></button>`).join('')}</div>
  <div class="ddw"><button class="btn" data-pop="new" aria-haspopup="true" aria-expanded="${pop === 'new'}">+ New request ${CHEV}</button>${pop === 'new' ? `<div class="pop right" role="menu">${NEWREQ.map(([k, l, x]) => `<a role="menuitem" href="#new-${k}">${l}<small>${x}</small></a>`).join('')}</div>` : ''}</div></div>
  ${list.length ? `<ul class="list card">${list.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${KIND[r.kind]}</a><small class="muted">${esc(reqLine(r))} · sent ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : `<div class="empty"><p class="strong">No requests here.</p><button class="btn sm q" data-rf="all">Show all</button></div>`}`); };
const reqPage = id => { const r = R_(id); if (!r) return page('Not found', '<p>That request does not exist.</p>', { backTo: 'requests' });
  const own = r.by === S.as, approver = EM(r.by).sup === S.as && r.status === 'pending';
  const rows = [['From', pl(r.by)], ['Type', KIND[r.kind] + (r.kind === 'leave' ? ` · ${LT(r.type).n}` : r.cat ? ` · ${esc(r.cat)}` : '')], ...(r.kind === 'leave' ? [['Dates', `${fD(r.from)}${r.to !== r.from ? ' – ' + fD(r.to) : ''}${r.part !== 'full' ? ` (${r.part})` : ''}`], ['Working days', days(r.days)], ['Covering', r.delegate ? pl(r.delegate) : '—']] : r.kind === 'overtime' ? [['Date', fD(r.date)], ['Hours', r.hours], ['Pay (estimate)', rp(r.hours * 48500)]] : r.kind === 'advance' ? [['Amount', rp(r.amount)], ['Repay', `${rp(Math.ceil(r.amount / r.months))} a month for ${plural(r.months, 'month')}`]] : [['Amount', rp(r.amount)], ['Receipt', esc(r.receipt || '—')]]), ['Reason', esc(r.reason)]];
  return page(`${KIND[r.kind]} ${esc(r.id)}`, `<section class="card"><div class="row" style="justify-content:space-between">${rsB(r.status)}<span class="s muted">Sent ${fD(r.at)}</span></div><dl class="dl" style="margin-top:12px">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
  <section class="card"><h2>History</h2><ul class="tl">${r.log.map(([d, t]) => `<li class="done"><span class="dt"></span><div><b>${esc(t)}</b><div class="s muted">${fD(d)}</div></div></li>`).join('')}${r.status === 'pending' ? `<li><span class="dt"></span><div><b>Waiting for ${esc(EM(EM(r.by).sup)?.n || 'People & Culture')}</b></div></li>` : ''}</ul></section>
  <div class="row wrap">${approver ? `<button class="btn" data-dec="${r.id}:approved">Approve</button><button class="btn dg" data-dec="${r.id}:rejected">Reject</button>` : ''}${own && r.status === 'pending' ? `<button class="btn q" data-cancel="${r.id}">Cancel request</button>` : ''}</div>`, { backTo: own ? 'requests' : 'inbox' }); };

const FORMS = {
  leave: () => { const f = form.leave ||= { type: 'annual', from: addDays(TODAY_S, 6), to: addDays(TODAY_S, 6), part: 'full', delegate: '', reason: '', letter: '' }, t = LT(f.type), b = bal();
    const wd = f.to >= f.from ? workdaysBetween(f.from, f.to) : [], n = wd.length === 1 && f.part !== 'full' ? .5 : wd.length, left = f.type === 'annual' ? b.left - n : null;
    const errs = [f.to < f.from && 'The end date is before the start date.', !wd.length && f.to >= f.from && 'Those dates have no working days.', f.type === 'annual' && left < 0 && `Only ${days(b.left)} of annual leave left. Shorten the dates or use unpaid leave.`, t.days && f.type !== 'annual' && n > t.days && `${t.n} is at most ${days(t.days)}.`, f.type === 'annual' && wd.length && workdaysBetween(addDays(TODAY_S, 1), wd[0]).length < 3 && 'Annual leave needs 3 working days’ notice; your supervisor may still approve it.', f.type === 'sick' && n >= 2 && !f.letter && 'Attach a doctor’s letter for 2 days or more.'].filter(Boolean);
    const block = errs.filter(x => !/notice/.test(x)), hols = f.to >= f.from ? Object.entries(HOLIDAYS).filter(([d]) => d >= f.from && d <= f.to) : [];
    return [`<label class="field"><span>Leave type</span><select name="type">${LEAVE_TYPES.map(x => `<option value="${x.id}" ${f.type === x.id ? 'selected' : ''}>${x.n}</option>`).join('')}</select><small class="muted">${esc(t.note)}</small></label>
    ${f.type === 'annual' ? `<p class="s" style="margin:0">Balance: <b>${days(b.left)}</b> left${b.pend ? ` (${days(b.pend)} waiting)` : ''}</p>` : ''}
    <div class="g2 tight"><label class="field"><span>From</span><input type="date" name="from" value="${f.from}" min="2026-01-01"></label><label class="field"><span>To</span><input type="date" name="to" value="${f.to}" min="${f.from}"></label></div>
    ${t.half && wd.length === 1 ? `<div class="field"><span>Part of day</span><div class="sg" role="radiogroup">${[['full', 'Full day'], ['morning', 'Morning'], ['afternoon', 'Afternoon']].map(([k, l]) => `<button type="button" role="radio" aria-pressed="${f.part === k}" aria-checked="${f.part === k}" data-f="part:${k}">${l}</button>`).join('')}</div></div>` : ''}
    <p class="s" style="margin:0"><b>${days(n)}</b> of working time${hols.length ? `; ${hols.map(([d, l]) => `${fD(d, false)} is ${esc(l)}`).join(', ')}, not counted` : ''}${left != null && n ? ` · leaves ${days(Math.max(left, 0))}` : ''}</p>
    <label class="field"><span>Who covers for you (optional)</span><select name="delegate"><option value="">Nobody</option>${EMP.filter(x => x.dept === me().dept && x.id !== S.as).map(x => `<option value="${x.id}" ${f.delegate === x.id ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>
    ${f.type === 'sick' ? `<label class="field"><span>Doctor’s letter ${n >= 2 ? '(required)' : '(optional)'}</span><input type="file" name="letter" accept="image/*,.pdf"><small class="muted">${f.letter ? 'Attached: ' + esc(f.letter) : 'Photo or PDF, up to 10 MB'}</small></label>` : ''}
    <label class="field"><span>Reason</span><input name="reason" value="${esc(f.reason)}" placeholder="Short reason for your supervisor"></label>`, errs, block, () => ({ kind: 'leave', type: f.type, from: f.from, to: f.to, part: wd.length === 1 ? f.part : 'full', days: n, delegate: f.delegate, reason: f.reason || '—', letter: f.letter })]; },
  expense: () => { const f = form.expense ||= { date: addDays(TODAY_S, -1), cat: 'Fuel & toll', amount: '', receipt: '', reason: '' }, lim = EXP_CATS[f.cat], amt = +String(f.amount).replace(/\D/g, '');
    const errs = [!amt && 'Enter the amount.', amt > lim && `Above the ${rp(lim)} limit for ${f.cat.toLowerCase()}; it needs a reason and may be cut.`, !f.receipt && 'Attach the receipt.'].filter(Boolean), block = errs.filter(x => !/limit/.test(x) || !f.reason.trim());
    return [`<label class="field"><span>Date spent</span><input type="date" name="date" value="${f.date}" max="${TODAY_S}"></label><label class="field"><span>Category</span><select name="cat">${Object.keys(EXP_CATS).map(c => `<option ${f.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select><small class="muted">Limit ${rp(lim)}</small></label>
    <label class="field"><span>Amount (Rp)</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label><label class="field"><span>Receipt</span><input type="file" name="receipt" accept="image/*,.pdf"><small class="muted">${f.receipt ? 'Attached: ' + esc(f.receipt) : 'Photo or PDF, up to 10 MB'}</small></label>
    <label class="field"><span>What was it for</span><input name="reason" value="${esc(f.reason)}"></label>`, errs, block, () => ({ kind: 'expense', cat: f.cat, amount: amt, receipt: f.receipt, reason: f.reason || '—' })]; },
  overtime: () => { const f = form.overtime ||= { date: addDays(TODAY_S, -1), hours: 2, reason: '' }, wk = isWorkday(f.date), max = wk ? 4 : 8;
    const errs = [f.date > TODAY_S && 'Overtime is asked for after it is worked.', (f.hours < 1 || f.hours > max) && `Between 1 and ${max} hours on a ${wk ? 'working day' : 'day off'}.`, !f.reason.trim() && 'Say what you worked on.'].filter(Boolean);
    return [`<label class="field"><span>Date worked</span><input type="date" name="date" value="${f.date}" max="${TODAY_S}"><small class="muted">${wk ? 'Working day: up to 4 hours' : 'Day off: up to 8 hours'}</small></label><label class="field"><span>Hours</span><input type="number" name="hours" min="1" max="${max}" step="0.5" value="${f.hours}"></label>
    <p class="s" style="margin:0">Estimated pay: <b>${rp(f.hours * 48500)}</b> (1.5× hourly rate, demo)</p><label class="field"><span>Work done</span><input name="reason" value="${esc(f.reason)}"></label>`, errs, errs, () => ({ kind: 'overtime', date: f.date, hours: +f.hours, reason: f.reason })]; },
  claim: () => { const f = form.claim ||= { cat: 'Outpatient', amount: '', receipt: '', reason: '' }, amt = +String(f.amount).replace(/\D/g, ''), left = CARE.limit - careUsed();
    const errs = [!amt && 'Enter the amount.', amt > left && `Only ${rp(left)} of your yearly limit is left.`, !f.receipt && 'Attach the invoice.'].filter(Boolean);
    return [`<p class="s" style="margin:0">Yearly limit left: <b>${rp(left)}</b> of ${rp(CARE.limit)}</p><label class="field"><span>Type</span><select name="cat">${CARE.cats.map(c => `<option ${f.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <label class="field"><span>Amount (Rp)</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label><label class="field"><span>Invoice</span><input type="file" name="receipt" accept="image/*,.pdf"><small class="muted">${f.receipt ? 'Attached: ' + esc(f.receipt) : 'Photo or PDF, up to 10 MB'}</small></label><label class="field"><span>Note</span><input name="reason" value="${esc(f.reason)}"></label>`, errs, errs, () => ({ kind: 'claim', cat: f.cat, amount: amt, receipt: f.receipt, reason: f.reason || '—' })]; },
  advance: () => { const f = form.advance ||= { amount: '', months: 2, reason: '' }, amt = +String(f.amount).replace(/\D/g, ''), max = Math.floor(PAYSLIPS.at(-1).net * ADVANCE.maxShare / 100000) * 100000, open = S.reqs.find(r => r.by === S.as && r.kind === 'advance' && r.status !== 'rejected' && r.status !== 'cancelled');
    const errs = [open && `You already have ${open.id} (${RS[open.status][2].toLowerCase()}); one advance at a time.`, !amt && 'Enter the amount.', amt > max && `At most ${rp(max)} (30% of your last net pay).`, !f.reason.trim() && 'Add a short reason.'].filter(Boolean);
    return [`<p class="s" style="margin:0">You can borrow up to <b>${rp(max)}</b>, repaid from your next 1–3 salaries.</p><label class="field"><span>Amount (Rp)</span><input name="amount" inputmode="numeric" value="${amt ? grp(amt) : ''}" placeholder="0"></label>
    <div class="field"><span>Repay over</span><div class="sg" role="radiogroup">${[1, 2, 3].map(m => `<button type="button" role="radio" aria-pressed="${+f.months === m}" aria-checked="${+f.months === m}" data-f="months:${m}">${plural(m, 'month')}</button>`).join('')}</div>${amt ? `<small class="muted">${rp(Math.ceil(amt / f.months))} deducted each month</small>` : ''}</div><label class="field"><span>Reason</span><input name="reason" value="${esc(f.reason)}"></label>`, errs, errs, () => ({ kind: 'advance', amount: amt, months: +f.months, reason: f.reason })]; },
};
const careUsed = () => CARE.used + S.reqs.filter(r => r.by === ME && r.kind === 'claim' && r.status === 'pending').reduce((a, r) => a + r.amount, 0);
let tried = false;
const newReq = k => { if (S.as !== ME) return page('New request', `<p class="muted">Switch to ${esc(EM(ME).n)}’s view to send requests.</p>`, { backTo: 'requests' });
  const [html, errs, block] = FORMS[k]();
  return page(`New ${KIND[k].toLowerCase()}`, `<form class="col card" data-form="req" data-k="${k}" novalidate>${html}
  ${errs.length && (tried || errs.some(e => /Only|before|at most|At most|already|limit|notice|between/i.test(e))) ? `<div class="note ${block.length ? 'd' : 'w'}"><span>${errs.map(esc).join('<br>')}</span></div>` : ''}
  <div class="wzb"><button class="btn" type="submit">Send to ${esc(EM(BOSS).first)}</button><a class="btn q" href="#requests">Cancel</a></div></form>`, { backTo: 'requests' }); };

/* ---------- Inbox ---------- */
const inboxPage = () => { const items = inbox(), acts = items.filter(i => i.act), rest = items.filter(i => !i.act);
  return page('Inbox', `${isBoss() ? `<section class="card"><div class="head"><h2>Waiting for you</h2><span class="s muted">${plural(acts.length, 'request')}</span></div>${acts.length ? `<ul class="list">${acts.map(i => `<li class="wrapli">${av(EM(i.r.by))}<span class="grow"><a class="lk" href="#r-${i.r.id}">${esc(i.t)}</a><small class="muted">${esc(i.x)} · ${esc(i.r.reason)}</small></span><span class="row" style="gap:6px"><button class="btn sm" data-dec="${i.r.id}:approved">Approve</button><button class="btn sm dg" data-dec="${i.r.id}:rejected">Reject</button></span></li>`).join('')}</ul>` : '<p class="muted">All caught up.</p>'}</section>` : ''}
  <section class="card"><div class="head"><h2>Updates</h2>${rest.some(i => !S.read.includes(i.id)) ? '<button class="lk" data-act="readall">Mark all read</button>' : ''}</div><ul class="list">${rest.map(i => `<li class="${S.read.includes(i.id) ? '' : 'unread'}"><span class="grow">${i.news ? `<button class="lk" data-news="${i.news.id}" data-rd="${i.id}">${esc(i.t)}</button>` : `<a class="lk" href="#r-${i.r.id}" data-rd="${i.id}">${esc(i.t)}</a>`}<small class="muted">${esc(i.x)} · ${fD(i.d, false)}</small></span>${i.r ? rsB(i.r.status) : `<span class="badge">${esc(i.x)}</span>`}</li>`).join('')}</ul></section>`); };

/* ---------- Account ---------- */
const mask = (v, keep = 4) => S.show ? v : '•••• ' + v.slice(-keep);
const account = () => { const e = me(), b = bal();
  return page('Account', `<section class="card prof">${av(e, 'lg')}<div><p class="strong" style="margin:0">${esc(e.n)}</p><p class="muted s" style="margin:0">${esc(e.email)}</p><p class="muted s" style="margin:0">${esc(e.title)} · ${esc(e.dept)}</p></div></section>
  <section class="card"><div class="head"><h2>Employment</h2></div><dl class="dl"><dt>Employee ID</dt><dd class="num">${e.no}</dd><dt>Type</dt><dd>${e.type}</dd><dt>Grade</dt><dd>${e.grade}</dd><dt>Joined</dt><dd>${fD(e.join)}</dd><dt>Time with us</dt><dd>${yrs(e.join)}</dd><dt>Supervisor</dt><dd>${e.sup ? pl(e.sup) : '—'}</dd><dt>Office</dt><dd>${esc(OF(e.office).n)}</dd></dl></section>
  <section class="card"><div class="head"><h2>Personal</h2><button class="lk" data-act="reveal" aria-pressed="${S.show}">${S.show ? 'Hide numbers' : 'Show numbers'}</button></div><dl class="dl"><dt>Born</dt><dd>${esc(e.born)}</dd><dt>Gender</dt><dd>${e.gender}</dd><dt>Blood type</dt><dd>${e.blood}</dd><dt>National ID (KTP)</dt><dd class="num">${mask(e.ktp)}</dd><dt>BPJS Ketenagakerjaan</dt><dd class="num">${mask(e.bpjs)}</dd><dt>Salary account</dt><dd class="num">${S.show ? esc(e.bank) : 'Bank Nusantara Demo · ' + mask(e.bank.slice(-10))}</dd><dt>Phone</dt><dd>${esc(e.phone)}</dd></dl><p class="s muted">Numbers are hidden on screen until you choose to show them. To change them, contact People &amp; Culture.</p></section>
  <section class="card"><h2>Leave balances</h2><ul class="list"><li><span class="grow">Annual leave<small class="muted">${b.total} days incl. ${BALANCE.annual.carried} carried over (use by 31 Mar)</small></span><b class="num">${days(b.left)} left</b></li><li><span class="grow">Marriage leave</span><b class="num">3 days</b></li><li><span class="grow">Bereavement leave</span><b class="num">2 days</b></li><li><span class="grow">Sick leave<small class="muted">No fixed limit; letter for 2+ days</small></span><b class="num">—</b></li></ul></section>
  <nav class="tiles small"><a href="#payslips">${ic('pay', 24)}<span>Payslips</span></a><a href="#life">${ic('life', 24)}<span>Benefits</span></a><a href="#attendance">${ic('att', 24)}<span>Attendance</span></a><a href="#requests">${ic('req', 24)}<span>Requests</span></a></nav>`); };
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
  return page('Who’s where', `<p class="muted">Today at ${hm(NOW_MIN)}. Tap a number to see the people.</p>${OFFICES.map(o => { const ppl = EMP.filter(e => e.office === o.id), n = g => ppl.filter(e => where(e.id)[2] === g).length;
    return `<section class="card"><div class="head"><h2>${esc(o.n)}</h2><span class="s muted">${plural(ppl.length, 'person')} · shift ${hm(o.shift[0])}</span></div><div class="stackbar">${groups.map(([g, c]) => n(g) ? `<i class="st-${c}" style="flex:${n(g)}" title="${g}: ${n(g)}"></i>` : '').join('')}</div>
    <div class="chips">${groups.map(([g, c, s]) => `<button class="chip st-${c}" data-wh="${o.id}|${g}"><b class="bi">${({ 'In office': '●', 'Working from home': '⌂', 'In the field': '➜', 'On leave': '◷', 'Not clocked in': '○' })[g]}</b>${g}<span class="n">${n(g)}</span></button>`).join('')}</div></section>`; }).join('')}`, { backTo: 'home' }); };
const lifePage = () => page('Benefits', `<ul class="list card">${BENEFITS.map(([t, x]) => `<li><span class="grow"><b>${esc(t)}</b><small class="muted">${esc(x)}</small></span></li>`).join('')}</ul><p class="s muted">Medical costs outside BPJS go through <a class="lk" href="#care">Medical claims</a>.</p>`, { backTo: 'home' });
const carePage = () => { const used = careUsed(), claims = S.reqs.filter(r => r.by === S.as && r.kind === 'claim');
  return page('Medical claims', `<section class="card"><div class="head"><h2>Yearly limit</h2><a class="btn sm" href="#new-claim">+ New claim</a></div><p><b class="big num">${rp(CARE.limit - used)}</b> <span class="muted">left of ${rp(CARE.limit)}</span></p><div class="track"><i style="width:${used / CARE.limit * 100}%"></i></div><p class="s muted">Resets 1 January. Covers you, your spouse and up to 3 children.</p></section>
  <section class="card"><h2>Your claims</h2>${claims.length ? `<ul class="list">${claims.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${esc(r.cat)}</a><small class="muted">${rp(r.amount)} · ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">No claims this year.</p>'}</section>`, { backTo: 'home' }); };
const cashPage = () => { const adv = S.reqs.filter(r => r.by === S.as && r.kind === 'advance'), max = Math.floor(PAYSLIPS.at(-1).net * ADVANCE.maxShare / 100000) * 100000;
  return page('Salary advance', `<section class="card"><p>Borrow up to <b>${rp(max)}</b> (30% of your last take-home pay) and repay it from your next 1–3 salaries. No interest.</p><a class="btn" href="#new-advance">Request an advance</a></section>
  <section class="card"><h2>Your advances</h2>${adv.length ? `<ul class="list">${adv.map(r => `<li><span class="grow"><a class="lk" href="#r-${r.id}">${rp(r.amount)}</a><small class="muted">${plural(r.months, 'month')} · ${fD(r.at, false)}</small></span>${rsB(r.status)}</li>`).join('')}</ul>` : '<p class="muted">None yet.</p>'}</section>`, { backTo: 'home' }); };
const projectPage = () => { const tot = d => PROJECTS.reduce((a, p) => a + (+S.ts[p.id][d] || 0), 0), all = WEEK.reduce((a, _, i) => a + tot(i), 0), target = WEEK.filter(isWorkday).length * 8;
  return page('Timesheet', `<p class="muted">Week of ${fD(WEEK[0], false)}. ${all} of ${target} hours logged (holidays not counted).</p><div class="track"><i style="width:${Math.min(100, all / target * 100)}%"></i></div>
  <section class="card scroll"><table class="tbl ts"><thead><tr><th>Project</th>${WEEK.map(d => `<th class="r">${fW(d).replace(/ \w+$/, '')}${HOLIDAYS[d] ? ' ★' : ''}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>
  ${PROJECTS.map(p => `<tr><td><b>${esc(p.n)}</b><div class="s muted">${p.code}</div></td>${WEEK.map((d, i) => `<td class="r"><input class="hrs" type="number" min="0" max="12" step="0.5" value="${S.ts[p.id][i] || ''}" data-ts="${p.id}:${i}" aria-label="${esc(p.n)}, ${fW(d)}" ${HOLIDAYS[d] || d > TODAY_S ? 'disabled' : ''}></td>`).join('')}<td class="r num">${S.ts[p.id].reduce((a, b) => a + (+b || 0), 0)}</td></tr>`).join('')}
  <tr><td class="strong">Total</td>${WEEK.map((d, i) => `<td class="r num ${tot(i) > 0 && tot(i) < 8 && isWorkday(d) && d < TODAY_S ? 'warnt' : ''}">${tot(i)}</td>`).join('')}<td class="r num strong">${all}</td></tr></tbody></table></section><p class="s muted">Future days and holidays (★) are locked. Hours save as you type.</p>`, { backTo: 'home' }); };

/* ---------- router ---------- */
const route = () => location.hash.slice(1) || 'home';
const view = r => { if (r.startsWith('p-')) return person(r.slice(2)); if (r.startsWith('r-')) return reqPage(r.slice(2)); if (r.startsWith('ev-')) return eventPage(r.slice(3)); if (r.startsWith('new-') && FORMS[r.slice(4)]) return newReq(r.slice(4));
  return ({ home, clock: clockPage, attendance, people, requests, inbox: inboxPage, account, payslips, news: newsPage, events: eventsPage, where: wherePage, life: lifePage, care: carePage, cash: cashPage, project: projectPage }[r] || home)(); };
const labelCells = () => $$('.stack td:not([data-l])').forEach(c => { c.dataset.l = c.closest('table').tHead?.rows[0].cells[c.cellIndex]?.textContent || ''; });
const render = () => { applyTheme(); const r = route(); shell(r); $('#view').innerHTML = view(r); labelCells(); save(); };
const safe = () => { try { render(); } catch (e) { console.error(e); $('#view').innerHTML = `<div class="note d"><span>Something went wrong: ${esc(e.message)}. <button class="link" data-act="reset">Reset demo data</button></span></div>`; } };
const keepFocus = fn => { const a = document.activeElement, n = a?.name, d = a?.dataset?.ts, i = a?.dataset?.in, pos = a?.selectionStart; fn(); const el = n ? $(`[name="${n}"]`) : d ? $(`[data-ts="${d}"]`) : i ? $(`[data-in="${i}"]`) : null; if (el) { el.focus(); try { if (pos != null) el.setSelectionRange(pos, pos); } catch (e) { } } };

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
  if (d.office != null) { flt.office = d.office; pop = null; return safe(); }
  if (d.st != null) { flt.st = d.st; pop = null; return safe(); }
  if (d.dept != null) { flt.dept = d.dept; return safe(); }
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
  if (t.dataset.ts) { const [p, i] = t.dataset.ts.split(':'); S.ts[p][i] = Math.max(0, Math.min(12, +t.value || 0)); save(); return keepFocus(safe); }
  const fk = r === 'clock' ? 'clock' : r.startsWith('new-') ? r.slice(4) : null; if (!fk || !form[fk] || !t.name) return;
  form[fk][t.name] = t.type === 'file' ? (t.files[0]?.name || '') : t.value;
  if (fk === 'leave' && t.name === 'from' && form.leave.to < t.value) form.leave.to = t.value;
  if (fk === 'leave' && t.name === 'type' && !LT(t.value).half) form.leave.part = 'full';
  keepFocus(safe); });
let qT;
document.addEventListener('input', e => { const t = e.target;
  if (t.dataset.in === 'q') { clearTimeout(qT); qT = setTimeout(() => { flt.q = t.value; keepFocus(safe); }, 200); return; }
  const r = route(), fk = r === 'clock' ? 'clock' : r.startsWith('new-') ? r.slice(4) : null; if (fk && form[fk] && t.name && t.type !== 'file' && t.type !== 'date') form[fk][t.name] = t.value; });
document.addEventListener('focusout', e => { const t = e.target; if (t.name && ['amount', 'hours', 'reason', 'note'].includes(t.name) && /^(new-|clock)/.test(route())) setTimeout(() => { if (!document.activeElement || document.activeElement === document.body || !$('#view').contains(document.activeElement)) safe(); }, 0); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { pop = null; safe(); } });
addEventListener('hashchange', () => { pop = null; tried = false; if ($('#dlg').open && !/^home$/.test(route())) $('#dlg').close(); safe(); scrollTo?.(0, 0); });
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { if (!S.theme) safe(); }); } catch (e) { }
safe();
}
