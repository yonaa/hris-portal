# Kalandra People

Clickable demo (POC) of a mobile-first HR self-service app (HRIS) for PT Kalandra Pangan Distribusi, a fictional food-service distributor. Rebuilt from an HRIS phone design and restyled in the Time Blocking design style (dark and light, teal outline buttons, Libre Franklin). Demo data only: company, people, ID numbers, places and amounts are invented. The demo clock is Tue 22 Dec 2026, 08:41.

- Single self-contained page: `demo/index.html` (vanilla JS, no backend, state in localStorage)
- Source: `src/` (head, TB base CSS, HRIS CSS, embedded font, seeded data library, app); `./build.sh` concatenates it into `demo/index.html`
- Test: `node smoke.js` (jsdom integration smoke test; set `JSDOM_PATH` if jsdom lives elsewhere)

## What it does

- A phone app at every width: on wide screens it is one framed phone column in the middle, with the demo controls (user, theme, spacing, about) beside it. On phones the same controls open from the picture on Home and the sliders icon on Account
- Bottom tab bar (Home, People, Request, Inbox, Account); forms and the map use the full height with a back arrow and one main button at the bottom
- Clock in with working type (office, home, field), office, location zone, own and family health check and a photo; late minutes shown; clock out; undo
- Attendance: month calendar with on time, late, WFH, leave and holidays (icon, word and colour), office versus home days per week, recent days
- Leave with live balance: holidays and weekends not counted, half days, notice rule, overdraw blocked, cover person, doctor's letter for sick leave of 2+ days
- Expenses with per-category limits and receipts, overtime with hour caps, medical claims against a yearly limit, salary advance capped at 30% of net pay
- Supervisor view: approve, or reject with a required reason; the employee sees the decision in the inbox
- People directory in two columns with search and a team, office and status filter; who is where today on an own drawn map with sites and counts; every name opens the person
- Account with masked ID numbers (show on request), leave balances, payslips, benefits
- Events with agenda, RSVP and points; news; weekly project timesheet with holidays locked

## Data library (`src/data.js`)

56 employees in 8 departments across 3 fictional offices, 45 days of attendance, public holidays and collective leave, leave policy and balances, 10 requests, expense limits, medical plan, 6 payslips, projects, news, events and benefits. Seeded, so every load is the same.

- Introduction: https://yonaa.github.io/hris-portal/
- Demo: https://yonaa.github.io/hris-portal/demo/

claude.ai artifact: https://claude.ai/artifact/WY4spY8qZurfm1BmVnSqnY (slug ef2f7780-638f-433d-a328-7ccc82d62c49). Republish demo/index.html there after every push.

## Spacing

Comfort or Compact, in the same menu as the theme. Compact is the default with a mouse on a wide window; touch screens start on Comfort and phones always use it. Test: `node smoke-density.js`.
