// Kalandra People: HRIS demo data library. Fictional company, people, ID numbers and amounts; seeded so every load matches.
const CO = { name: 'PT Kalandra Pangan Distribusi', short: 'Kalandra', domain: 'kalandra.example' };
const TODAY_S = '2026-12-22'; // Tuesday
const NOW_MIN = 8 * 60 + 41; // 08:41, the demo clock
const rng = seed => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const R = rng(22122026), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
const dow = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };

/* Public holidays and collective leave (cuti bersama) around the demo date */
const HOLIDAYS = { '2026-12-24': 'Christmas Eve (collective leave)', '2026-12-25': 'Christmas Day', '2027-01-01': "New Year's Day", '2026-11-02': 'Regional holiday (demo)' };
const isWorkday = s => dow(s) > 0 && dow(s) < 6 && !HOLIDAYS[s];

/* Places. Fictional buildings; the geofence radius decides the location zone at clock-in. */
const OFFICES = [
  { id: 'HQ', n: 'Menara Kalandra, Jakarta', short: 'Jakarta HQ', radius: 150, shift: [8 * 60 + 30, 17 * 60 + 30] },
  { id: 'CKR', n: 'Cikarang Distribution Centre', short: 'Cikarang DC', radius: 300, shift: [7 * 60, 16 * 60] },
  { id: 'SBY', n: 'Surabaya Distribution Centre', short: 'Surabaya DC', radius: 300, shift: [7 * 60, 16 * 60] },
];
const OF = id => OFFICES.find(o => o.id === id);
const DEPTS = ['Sales', 'Operations', 'Logistics', 'Finance', 'People & Culture', 'IT', 'Procurement', 'Marketing'];

/* People */
const FIRST = ['Rani', 'Bima', 'Dewi', 'Fajar', 'Sinta', 'Yoga', 'Laras', 'Rizky', 'Nadia', 'Arif', 'Tari', 'Galih', 'Putri', 'Hendra', 'Maya', 'Doni', 'Intan', 'Wahyu', 'Citra', 'Bayu', 'Ayu', 'Eko', 'Lia', 'Andi', 'Sekar', 'Teguh', 'Nina', 'Reza', 'Fitri', 'Joko', 'Vina', 'Agus', 'Mira', 'Dimas', 'Rosa', 'Yusuf', 'Indah', 'Hadi', 'Kirana', 'Satria', 'Wulan', 'Irfan', 'Dian', 'Gita', 'Ilham', 'Nisa', 'Raka', 'Elsa', 'Tomi', 'Sari', 'Adit', 'Rina', 'Krisna', 'Uli', 'Benny', 'Hana', 'Pandu', 'Zahra', 'Rudi', 'Melati'];
const LAST = ['Kusuma', 'Santoso', 'Lestari', 'Pratama', 'Wibowo', 'Anggraini', 'Saputra', 'Permata', 'Hidayat', 'Rahayu', 'Nugroho', 'Halim', 'Wijayanti', 'Siregar', 'Maulana', 'Utami', 'Gunawan', 'Puspita', 'Firmansyah', 'Sari'];
const TITLES = {
  Sales: ['Sales Manager', 'Key Account Executive', 'Sales Executive', 'Sales Admin'], Operations: ['Operations Manager', 'Warehouse Supervisor', 'Inventory Controller', 'Warehouse Staff'],
  Logistics: ['Logistics Manager', 'Fleet Coordinator', 'Route Planner', 'Driver'], Finance: ['Finance Manager', 'Accountant', 'AP Officer', 'Tax Officer'],
  'People & Culture': ['P&C Manager', 'HR Business Partner', 'Payroll Officer', 'Recruiter'], IT: ['IT Manager', 'Systems Analyst', 'Support Engineer', 'Data Analyst'],
  Procurement: ['Procurement Manager', 'Buyer', 'Vendor Officer', 'Procurement Admin'], Marketing: ['Marketing Manager', 'Brand Executive', 'Content Designer', 'Trade Marketing'],
};
const COLORS = ['#2b7b77', '#6b5fb5', '#b5642b', '#2b62b5', '#9b3a6f', '#4f7d2b', '#8a6d1d', '#356f8f'];
const EMP = [];
DEPTS.forEach((dept, di) => {
  const size = dept === 'Sales' ? 8 : dept === 'Operations' || dept === 'Logistics' ? 9 : 6;
  for (let i = 0; i < size; i++) {
    const n = EMP.length, first = FIRST[n % FIRST.length], last = LAST[(n * 7 + di) % LAST.length];
    const office = dept === 'Operations' || dept === 'Logistics' ? (i % 3 === 2 ? 'SBY' : 'CKR') : 'HQ';
    const joinY = i === 0 ? ri(2014, 2019) : ri(2017, 2026), joinM = ri(1, joinY === 2026 ? 10 : 12);
    EMP.push({
      id: 'E' + String(n + 1).padStart(2, '0'), no: String(240100 + n * 37), n: `${first} ${last}`, first, dept, office,
      title: TITLES[dept][Math.min(i, 3)], lead: i === 0, grade: i === 0 ? 'M2' : i === 1 ? 'S3' : pick(['S1', 'S2', 'S2', 'J3']),
      join: `${joinY}-${String(joinM).padStart(2, '0')}-${String(ri(1, 28)).padStart(2, '0')}`,
      type: joinY >= 2026 ? 'Probation' : i > 5 && R() < .4 ? 'Contract' : 'Permanent',
      born: `${pick(['Bandung', 'Semarang', 'Medan', 'Malang', 'Makassar', 'Bogor', 'Yogyakarta', 'Palembang'])}, ${ri(1, 28)} ${pick(['January', 'March', 'May', 'July', 'September', 'November'])} ${ri(1978, 2001)}`,
      gender: ['Rani', 'Dewi', 'Sinta', 'Laras', 'Nadia', 'Tari', 'Putri', 'Maya', 'Intan', 'Citra', 'Ayu', 'Lia', 'Sekar', 'Nina', 'Fitri', 'Vina', 'Mira', 'Rosa', 'Indah', 'Kirana', 'Wulan', 'Dian', 'Gita', 'Nisa', 'Elsa', 'Sari', 'Rina', 'Uli', 'Hana', 'Zahra', 'Melati'].includes(first) ? 'Female' : 'Male',
      blood: pick(['A', 'B', 'AB', 'O', 'O']), color: COLORS[n % COLORS.length],
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${CO.domain}`, phone: `0812-0000-${String(1000 + n * 13).slice(-4)}`,
      ktp: '9900' + String(Math.floor(R() * 1e12)).padStart(12, '0'), bpjs: '0009' + String(Math.floor(R() * 1e9)).padStart(9, '0'),
      bank: `Bank Nusantara Demo · ${String(Math.floor(R() * 1e10)).padStart(10, '0')}`,
    });
  }
});
EMP.forEach(e => { if (!e.lead) e.sup = EMP.find(x => x.dept === e.dept && x.lead).id; else e.sup = e.dept === 'People & Culture' ? null : EMP.find(x => x.dept === 'People & Culture' && x.lead).id; });
const EM = id => EMP.find(e => e.id === id);
const ME = 'E02', BOSS = EM(ME).sup; // demo employee and her supervisor

/* Attendance: last 45 calendar days for everyone; today partly filled (it is 08:41) */
const DAYS = []; for (let i = 44; i >= 0; i--) DAYS.push(addDays(TODAY_S, -i));
const ATT = {};
EMP.forEach((e, ei) => {
  const of = OF(e.office), punctual = .55 + R() * .45, wfhOk = e.office === 'HQ';
  ATT[e.id] = DAYS.filter(isWorkday).map(d => {
    const today = d === TODAY_S, r = R();
    if (!today && r < .035) return { d, kind: 'leave', note: 'Annual leave' };
    if (!today && r < .05) return { d, kind: 'sick', note: 'Sick (letter attached)' };
    const type = wfhOk && (dow(d) === 5 || R() < .12) ? 'WFH' : e.dept === 'Sales' && R() < .25 ? 'Field' : 'Office';
    const late = R() > punctual ? ri(3, 48) : -ri(2, 25), inM = of.shift[0] + late, outM = of.shift[1] + ri(-5, 70);
    if (today) { if (inM > NOW_MIN || (ei % 11 === 3)) return { d, kind: 'none' }; return { d, kind: 'in', type, inM, health: 'Healthy', zone: type === 'Office' ? 'Inside' : 'Outside' }; }
    return { d, kind: 'in', type, inM, outM, health: R() < .04 ? 'Unwell' : 'Healthy', zone: type === 'Office' ? 'Inside' : 'Outside' };
  });
});
ATT[ME] = ATT[ME].filter(a => a.d !== TODAY_S).concat({ d: TODAY_S, kind: 'none' }); // the demo user has not clocked in yet
ATT[ME].filter(a => a.kind === 'in' && a.d < TODAY_S).slice(-9).filter((a, i) => i % 4 === 1).forEach((a, i) => { a.inM = 8 * 60 + 30 + [14, 27, 9][i]; }); // a few late days for the demo user
const todayOf = id => ATT[id].find(a => a.d === TODAY_S) || { kind: 'none' };
['E05', 'E23', 'E41'].forEach(id => { const a = todayOf(id); a.kind = 'leave'; a.note = 'Annual leave'; });

/* Leave policy and balances (days). Annual leave is 12 days a year; up to 6 carry over until March. */
const LEAVE_TYPES = [
  { id: 'annual', n: 'Annual leave', days: 12, half: true, note: 'Paid. Request at least 3 working days ahead.' },
  { id: 'sick', n: 'Sick leave', days: null, half: false, note: 'Paid. A doctor’s letter is needed for 2 days or more.' },
  { id: 'marriage', n: 'Marriage leave', days: 3, half: false, note: 'Paid, once. For your own wedding.' },
  { id: 'bereave', n: 'Bereavement leave', days: 2, half: false, note: 'Paid. For close family.' },
  { id: 'unpaid', n: 'Unpaid leave', days: null, half: true, note: 'Deducted from salary. Needs P&C approval too.' },
];
const LT = id => LEAVE_TYPES.find(t => t.id === id);
const BALANCE = { annual: { entitled: 12, carried: 2, used: 9.5, of: { [BOSS]: 6 } }, marriage: { entitled: 3, carried: 0, used: 0 }, bereave: { entitled: 2, carried: 0, used: 0 } };

/* Requests (seed). kind: leave | expense | overtime | advance | claim. status: pending | approved | rejected | cancelled */
const REQ = [
  { id: 'RQ-2611', kind: 'leave', by: ME, at: '2026-11-03', type: 'annual', from: '2026-11-13', to: '2026-11-13', part: 'full', days: 1, reason: 'Family event', status: 'approved', log: [['2026-11-03', 'Sent'], ['2026-11-04', `Approved by ${EM(BOSS).n}`]] },
  { id: 'RQ-2640', kind: 'expense', by: ME, at: '2026-12-15', cat: 'Fuel & toll', amount: 486000, receipt: 'toll-receipts-dec.pdf', reason: 'Client visits Bekasi and Karawang, 12–14 Dec', status: 'pending', log: [['2026-12-15', 'Sent']] },
  { id: 'RQ-2633', kind: 'overtime', by: ME, at: '2026-12-08', date: '2026-12-06', hours: 4, reason: 'Year-end stock count support (Saturday)', status: 'approved', log: [['2026-12-08', 'Sent'], ['2026-12-09', `Approved by ${EM(BOSS).n}`]] },
  { id: 'RQ-2618', kind: 'claim', by: ME, at: '2026-11-20', cat: 'Outpatient', amount: 375000, receipt: 'clinic-invoice.jpg', reason: 'General practitioner and medicine', status: 'approved', log: [['2026-11-20', 'Sent'], ['2026-11-22', 'Approved by People & Culture']] },
  { id: 'RQ-2602', kind: 'expense', by: ME, at: '2026-10-28', cat: 'Client entertainment', amount: 1250000, receipt: 'lunch-bill.jpg', reason: 'Lunch with new distributor', status: 'rejected', log: [['2026-10-28', 'Sent'], ['2026-10-29', `Rejected by ${EM(BOSS).n}: above the Rp 1,000,000 per-meal limit; resend split per day or with Sales Director approval`]] },
];
// team requests waiting for the supervisor
[['E04', 'leave', { type: 'annual', from: '2026-12-28', to: '2026-12-31', part: 'full', days: 4, reason: 'Year-end holiday with family' }],
 ['E06', 'expense', { cat: 'Travel', amount: 2340000, receipt: 'flight-sby.pdf', reason: 'Flight to Surabaya for distributor onboarding' }],
 ['E07', 'overtime', { date: '2026-12-19', hours: 3, reason: 'Closing the December order backlog' }],
 ['E03', 'leave', { type: 'sick', from: '2026-12-21', to: '2026-12-21', part: 'full', days: 1, reason: 'Fever', letter: '' }],
 ['E08', 'advance', { amount: 3000000, months: 3, reason: 'School fees' }],
].forEach(([by, kind, x], i) => REQ.push({ id: 'RQ-26' + (50 + i), kind, by, at: addDays(TODAY_S, -1 - (i % 3)), ...x, status: 'pending', log: [[addDays(TODAY_S, -1 - (i % 3)), 'Sent']] }));

const EXP_CATS = { 'Fuel & toll': 1500000, Travel: 5000000, Meals: 250000, 'Client entertainment': 1000000, 'Phone & data': 300000, Parking: 200000 };
const CARE = { limit: 15000000, cats: ['Outpatient', 'Dental', 'Glasses', 'Lab tests', 'Maternity'], used: 2825000 };
const ADVANCE = { maxShare: .3 }; // up to 30% of net pay, repaid over 1–3 months

/* Payslips: last 6 months for the demo user */
const PAYSLIPS = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'].map((m, i) => {
  const basic = 8400000, allow = 1750000, ot = [0, 420000, 0, 630000, 0, 840000][i], bpjsK = 168000, bpjsH = 84000, pph = 296000 + ot * .05;
  return { m, basic, allow, ot, bpjsK, bpjsH, pph: Math.round(pph), net: basic + allow + ot - bpjsK - bpjsH - Math.round(pph), paid: m === '2026-12' ? '2026-12-23' : `${m}-25` };
});

/* Project timesheet (this week) */
const PROJECTS = [
  { id: 'P1', n: 'Distributor onboarding · East Java', code: 'SAL-26-14' }, { id: 'P2', n: 'Key account renewals 2027', code: 'SAL-26-19' },
  { id: 'P3', n: 'CRM data clean-up', code: 'IT-26-07' }, { id: 'P4', n: 'Internal / admin', code: 'GEN' },
];
const WEEK = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'];
const TIMESHEET = { P1: [3, 0, 0, 0, 0], P2: [2.5, 0, 0, 0, 0], P3: [0, 0, 0, 0, 0], P4: [2.5, 0, 0, 0, 0] };

/* News, events, benefits */
const NEWS = [
  { id: 'N1', d: '2026-12-21', tag: 'Policy', t: 'Collective leave on 24 December', b: '24 December is collective leave and counts against annual leave. Warehouses run a skeleton shift; check your roster.' },
  { id: 'N2', d: '2026-12-18', tag: 'Payroll', t: 'December salary paid on the 23rd', b: 'Because of the holidays, December pay arrives on 23 December instead of the 25th. Payslips appear the same day.' },
  { id: 'N3', d: '2026-12-12', tag: 'Health', t: 'Free flu shots at Jakarta HQ and Cikarang DC', b: 'Book a slot in the Care section. Family members covered by your plan may join.' },
  { id: 'N4', d: '2026-12-05', tag: 'Company', t: 'Surabaya DC passes its food-safety audit', b: 'Zero major findings. Thank you to the Operations and Logistics teams.' },
  { id: 'N5', d: '2026-11-28', tag: 'Policy', t: 'New expense limits from January', b: 'Client meals rise to Rp 1,250,000 per meal. Fuel stays at Rp 1,500,000 a week.' },
];
const EVENTS = [
  { id: 'EV1', n: 'Kalandra Family Day 2027', d: '2027-01-16', place: 'Taman Seribu Pohon (demo venue), Bogor', theme: 'One Table', points: 195, level: 'Rookie', next: 'Regular at 300 points',
    about: 'A day out for employees and their families: games by team, a lunch cooked by our own chefs, and the year’s service awards. Points come from joining activities; teams with the most points pick the 2027 charity.',
    agenda: [['07:00', 'Meet up', 'Jakarta HQ lobby'], ['07:15', 'Briefing and bus check-in', 'Jakarta HQ'], ['07:30', 'Buses leave', 'Jakarta HQ'], ['09:00', 'Arrive and team photo', 'Venue gate'], ['09:30', 'Team games', 'Main field'], ['12:00', 'Lunch: One Table', 'Pavilion'], ['14:00', 'Service awards', 'Pavilion'], ['16:00', 'Buses back', 'Venue gate']],
    rsvp: null },
  { id: 'EV2', n: 'Food-safety refresher', d: '2027-01-08', place: 'Training room 3, Jakarta HQ', theme: 'Mandatory for Sales and Operations', points: 0, about: '90-minute refresher on cold-chain handling and complaints.', agenda: [['09:00', 'Session', 'Training room 3'], ['10:30', 'Quiz', 'Online']], rsvp: 'going' },
];
const BENEFITS = [
  ['Health insurance', 'Plan B (employee, spouse, 2 children). Inpatient room class 1.'], ['BPJS Kesehatan', 'Class 1, paid by company and you (1%).'],
  ['BPJS Ketenagakerjaan', 'JHT, JKK, JKM and JP active.'], ['Annual medical check-up', 'Every March, partner clinics in Jakarta, Cikarang and Surabaya.'],
  ['Wellness allowance', 'Rp 300,000 a month for sport or gym.'], ['Year-end gift', 'Food hamper, delivered to your office on 23 December.'],
];
