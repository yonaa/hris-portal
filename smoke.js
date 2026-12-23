// jsdom smoke test: node smoke.js  (jsdom from the TB project's node_modules; set JSDOM_PATH to override)
const { JSDOM } = require(process.env.JSDOM_PATH || 'jsdom');
const html = require('fs').readFileSync(__dirname + '/demo/index.html', 'utf8');
const KEY = 'kal-hris-v1';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)); };
const boot = (pre, hash = '') => new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/' + hash, pretendToBeVisual: true,
  beforeParse(w) { if (pre) w.localStorage.setItem(KEY, pre); w.matchMedia = () => ({ matches: false, addEventListener() { } }); w.scrollTo = () => { }; w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.HTMLDialogElement.prototype.close = function () { this.open = false; }; w.crypto.randomUUID ||= () => 'id-' + Math.random(); } });
const sleep = () => new Promise(r => setTimeout(r, 15));

(async () => {
// broken or old saved state must never blank the page
for (const pre of ['not json', 'null', '[]', '{"v":1}', '{"v":1,"user":"s2","procs":[{"id":"x"}]}', '{"v":0,"user":"s2","theme":"light"}']) {
  const x = boot(pre), errs = []; x.window.addEventListener('error', e => errs.push(e.message)); await sleep();
  const t = x.window.document.querySelector('#view').textContent;
  ok(t.length > 100 && !errs.length && !/went wrong/.test(t), 'state ' + pre + ' ' + errs.join());
}

const dom = boot();
const w = dom.window, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
const errs = []; w.addEventListener('error', e => errs.push(e.message));
const click = async el => { if (!el) throw new Error('no element ' + new Error().stack.split('\n')[2]); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); await sleep(); };
const nav = async h => { w.location.hash = h; await sleep(); };
const txt = () => $('#view').textContent;
const btn = s => $$('button, a').find(b => b.textContent.trim().includes(s));
const set = async (el, v) => { el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); await sleep(); };
const submit = async f => { f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep(); };
const store = () => JSON.parse(w.localStorage.getItem('kal-hris-v1'));

// home
ok(/Good morning, Bima/.test(txt()), 'greeting');
ok($$('#tabbar a').length === 5 && $('#tabbar a.on')?.textContent.includes('Home'), 'tab bar');
ok($$('.tiles a').length === 8, '8 tiles');
ok(/left of 14/.test(txt()), 'leave balance');
ok($('#phone #view') && $('#phone #tabbar') && $('#phone #dlg') && $('#phone #toast') && !$('.topnav') && !$('#phone #top'), 'everything lives in the phone column, demo controls outside, no top menu');
ok(w.getComputedStyle($('#phone')).maxWidth === '430px' && w.getComputedStyle($('#phone')).overflow === 'hidden', 'phone column width');
ok($('.hi h1') && $('.hi [data-pop=as]') && $$('.clk > a, .clk > button').length === 2, 'greeting, picture, clock in | clock out');
ok(!/Lorem|First Last|XXX|companyemail|\bUSD\b/.test(d.body.textContent), 'no placeholders');

// every route renders
for (const r of ['clock', 'attendance', 'people', 'requests', 'inbox', 'account', 'payslips', 'news', 'events', 'where', 'life', 'care', 'cash', 'project', 'p-E01', 'r-RQ-2640', 'ev-EV1', 'new-leave', 'new-expense', 'new-overtime', 'new-claim', 'new-advance', 'p-NOPE', 'r-NOPE', 'bogus']) {
  await nav(r); ok(txt().length > 80 && !/went wrong/.test(txt()), 'route ' + r);
}

// clock in: blocked until health, family, photo
await nav('clock');
await submit($('form[data-form=clock]'));
ok(/Still needed/.test(txt()) && !store().clock, 'clock blocked');
await click($('[data-f="health:Healthy"]')); await click($('[data-f="fam:Healthy"]')); await click($('[data-act=photo]'));
ok(!/Still needed/.test(txt()), 'clock ready');
await click($('[data-f="type:Field"]')); ok(/Still needed: where you are/.test(txt()), 'field needs note');
await click($('[data-f="type:Office"]'));
await submit($('form[data-form=clock]'));
ok(w.location.hash === '#home' && $('#dlg').open && /08:41/.test($('#dlg').textContent) && /late/.test($('#dlg').textContent), 'clocked in late');
await click($('[data-x]'));
ok(/In at/.test(txt()) && /11 min late/.test(txt()), 'home shows clock in');
await click($('[data-act=clockout]')); await click($('[data-act=clockout2]'));
ok(/out at/.test(txt()), 'clock out');
await click($('#undo')); ok(!/out at/.test(txt()) && /In at/.test(txt()), 'undo clock out');

// leave: balance, notice, overdraw, holiday not counted
await nav('new-leave');
const f = () => $('form[data-form=req]');
await set(f().elements.from, '2026-12-23'); await set(f().elements.to, '2026-12-28');
ok(/2 days of working time/.test(txt()) && /Christmas/.test(txt()), 'holidays skipped: ' + (txt().match(/\S+ days? of working time/) || [''])[0]);
ok(/notice/.test(txt()), 'notice warning');
await set(f().elements.to, '2027-01-29'); ok(/Only .* of annual leave left/.test(txt()), 'overdraw blocked');
await submit(f()); ok(/^#new-leave/.test(w.location.hash), 'not sent when overdrawn');
await set(f().elements.from, '2027-01-11'); await set(f().elements.to, '2027-01-11');
await set(f().elements.pt, 'AM'); ok(/½ day/.test(txt()), 'half day');
await set(f().elements.pt, 'PM'); await set(f().elements.pf, 'PM'); ok(/½ day/.test(txt()) && f().elements.pt.value === 'PM', 'half day, afternoon');
await click($('[data-cal=from]')); ok($$('.dy').length === 21, 'date row opens the working-day calendar: ' + $$('.dy').length);
await click($('[data-pick="from:2027-01-12"]')); ok(f().elements.from.value === '2027-01-12' && f().elements.to.value === '2027-01-12' && !$('.dy'), 'picking a day fills both dates');
await click($('[data-act=hist]')); ok(/Leave history/.test(txt()) && $('a[href="#r-RQ-2611"]'), 'leave history opens');
await set(f().elements.reason, 'Dentist');
await submit(f());
ok(/^#r-RQ-27/.test(w.location.hash) && /Waiting/.test(txt()) && /Dentist/.test(txt()), 'leave sent');
const newId = w.location.hash.slice(3);
await nav('home'); ok(/waiting for approval/.test(txt()), 'pending shown in balance');

// expense over limit warns
await nav('new-expense');
await set(f().elements.amount, '2500000'); ok(/limit/.test(txt()), 'expense limit');

// approver view
await nav('home'); await click($('#phone [data-pop=as]')); await click($('.pop [data-as=E01]'));
ok(/Supervisor view/.test($('#top').textContent) && /Your team today/.test(txt()), 'boss view');
await nav('inbox');
ok($$('[data-dec]').length >= 10 && txt().includes('Bima Permata asks for leave'), 'approvals listed');
await click($(`[data-dec="${newId}:approved"]`));
ok(/approved/.test($('#toast').textContent), 'approved toast');
await click($('[data-dec="RQ-2651:rejected"]')); ok($('#dlg').open, 'reject asks reason');
await submit($('form[data-form=reject]')); ok($('#dlg').open, 'reason required');
$('#dlg textarea').value = 'Book the economy promo fare'; await submit($('form[data-form=reject]'));
ok(!$('#dlg').open && /rejected/.test($('#toast').textContent), 'rejected');
await nav('account'); await click($('#phone [data-pop=as]')); await click($('.pop [data-as=E02]'));
await nav('inbox'); ok(/Leave approved/.test(txt()) && $('.dotn'), 'employee sees decision + badge');

// people: filters, tappable
await nav('people');
ok($$('.pcard').length === 56, 'directory 56');
ok(!$('[data-in=q]') && !$('.pop'), 'search and filter start closed');
await click($('[data-pop=flt]')); ok($$('.pop [data-dept]').length === 9 && $$('.pop [data-office]').length === 4 && $$('.pop [data-st]').length === 6, 'team, office and status in the filter');
await click($('.pop [data-dept="Finance"]')); ok($$('.pcard').length === 6 && $('.pop') && $('.pop [data-dept="Finance"]').getAttribute('aria-checked') === 'true', 'dept filter');
await click($('[data-act=popx]')); ok(!$('.pop') && /Finance/.test($('.scrollx [data-dept]').textContent), 'filter in use shown as a chip');
ok(w.getComputedStyle($('.scrollx')).overflowX === 'auto' && [...$('.scrollx').children].every(c => w.getComputedStyle(c).flexShrink === '0'), 'chips scroll sideways, never squashed');
await click($('[data-act=srch]')); ok(d.activeElement === $('[data-in=q]'), 'search opens with the cursor in it');
const q = $('[data-in=q]'); q.value = 'zzz'; q.dispatchEvent(new w.Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 260)); ok(/Nobody matches/.test(txt()), 'empty state');
await click(btn('Clear filters')); ok($$('.pcard').length === 56, 'clear');
await click($('[data-pop=flt]')); await click($('.pop [data-st="On leave"]')); ok($$('.pcard').length === 3, 'on leave 3: ' + $$('.pcard').length);
await nav('where'); ok($('.mapbd > .map') && $$('.rail button').length === 4 && $$('.cnts button').length === 5 && $$('.mpin').length === 3, 'map, site rail, count strip');
ok($$('.cnts b').reduce((a, b) => a + +b.textContent, 0) === 56, 'counts add up');
await click($('.mpin[data-site=CKR]')); ok(/Cikarang Distribution Centre/.test($('.mcap').textContent), 'pin selects a site');
const cnt = +$('.cnts [data-wh^="CKR|"] b').textContent; await click($('.cnts [data-wh^="CKR|"]')); ok(w.location.hash === '#people' && /Cikarang/.test($('.scrollx [data-office]').textContent) && $$('.pcard').length === cnt, 'who-is-where drills');
await nav('p-E02'); ok(/Rani Kusuma/.test(txt()) && $('a[href="#p-E01"]'), 'supervisor link');

// attendance calendar day
await nav('attendance'); ok($$('.cd').length === 31, 'calendar 31 days');
await click($('[data-day="2026-12-25"]')); ok(/Christmas/.test($('#dlg').textContent), 'holiday day');
await click($('[data-x]'));

// account masking
await nav('account'); ok(!/9900\d{12}/.test(txt()), 'KTP masked');
await click($('[data-act=reveal]')); ok(/9900\d{12}/.test(txt()), 'KTP shown');
await nav('payslips'); await click($('[data-slip="2026-12"]')); ok(/Take-home pay/.test($('#dlg').textContent), 'payslip');
await click($('[data-x]'));

// event RSVP + undo
await nav('ev-EV1'); await click($('[data-rsvp="EV1:going"]')); ok(/220/.test(txt()), 'points +25');
await click($('#undo')); ok(/195/.test(txt()), 'undo rsvp');

// timesheet
await nav('project'); await set($('[data-ts="P3:1"]'), '3'); ok(/11 of 24 hours/.test(txt()), 'timesheet total: ' + (txt().match(/\d+ of \d+ hours/) || [''])[0]);
ok($('[data-ts="P1:3"]').disabled, 'holiday locked');

// pressing Send right after typing: the field's change must not replace the button under the mouse
await nav('home'); await nav('new-leave'); { const bt = $('form[data-form=req] [type=submit]'), i = $('[name=reason]'), ev = (el, n) => el.dispatchEvent(new w.MouseEvent(n, { bubbles: true })); i.focus(); i.value = 'Family'; ev(bt, 'mousedown'); i.dispatchEvent(new w.Event('change', { bubbles: true })); ok(bt.isConnected, 'Send keeps its first click'); ev(bt, 'mouseup'); await sleep(); ok(!bt.isConnected, 'form redraws after the click'); }

// dropdown closes on outside click; theme; reset
await nav('home'); await click($('[data-pop=as]')); ok($('.pop'), 'menu open'); await click($('#view')); ok(!$('.pop'), 'menu closes');
await click($('[data-pop=as]')); await click($('.pop [data-act=about]')); ok($('#dlg').open && /fictional/.test($('#dlg').textContent), 'about'); await click($('[data-x]'));
await click($('[data-pop=as]')); await click($('.pop [data-theme=light]')); ok(d.body.classList.contains('light'), 'light theme');
await click($('[data-pop=as]')); await click($('.pop [data-act=reset]')); await nav('requests'); ok(!$$('a').some(a => a.href.includes(newId)), 'reset');

await nav('new-leave'); ok(!/working days’ notice/.test($('#view').textContent), 'default leave date gives enough notice');
const left = () => $$('#view .big.num').map(e => e.textContent).find(x => /day/.test(x)); await nav('home'); const mineL = left(); await click($('#phone [data-pop=as]')); await click($('.pop [data-as=E01]')); await nav('home'); ok(mineL && left() && left() !== mineL, 'each person has their own leave balance'); await click($('#phone [data-pop=as]')); await click($('.pop [data-as=E02]'));
ok(!errs.length, 'errors: ' + errs.join(' | '));
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
