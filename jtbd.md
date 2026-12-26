# Jobs to be done

**Built from:** [personas.md](personas.md) and [research/research.md](research/research.md). **Date:** 2026-12-26.
**Format:** "When [situation], I want to [motivation], so I can [outcome]."
**Personas** (names from the registry [personas.md](personas.md)): **Solo biller** (primary) · Team biller · Time tracker.

## Read this first

- **A job is in the main list only if it grew from research data.** Jobs without a source are in "Hypotheses" at the end.
- **The sources are competitor pages and screenshots, not people's words.** The research has no interviews and no reviews from our audience (see [people.md](research/notes/people.md)).
  - So a source shows that the market builds for this job. Whether people really have it, and how much it matters to them, is unconfirmed.
- **Source marks:** 🌐 competitor page · 📷 screenshot · 🗣 review · 📄 brief (an assumption) · O# observation in [people.md](research/notes/people.md).

---

## Main job

**M. When I've done paid work for a client, I want to turn the hours I worked into money received without extra effort, so I can be paid for all my time and get back to the work itself.**
- **Persona:** Solo biller (primary), Team biller.
- **Grew from:**
  - Harvest: "Over 70,000 companies use Harvest to turn tracked hours into paid invoices". 📷 [harvest-home](research/screens/04-harvest-home.png) · 🌐 [getharvest.com](https://www.getharvest.com/)
  - Stripe: "Get paid faster…". 📷 [stripe-invoicing](research/screens/04-stripe-invoicing.png)
  - The whole chain from time to payment takes many steps today: about 8 in Toggl, 6 in Clockify, and 6 required in Stripe. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing) · [Stripe docs](https://docs.stripe.com/invoicing/dashboard)
  - research.md: Matrix, axes 1–4; Patterns.

## Related jobs on the way to the main job

**J1. When I start or switch to work for a client, I want my hours to be captured as I go, so I can bill every hour I worked.**
- **Persona:** Time tracker, Solo biller.
- **Grew from:**
  - Every competitor opens on capturing time: Toggl's Timer page, and Clockify's "What are you working on?" + START. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](research/screens/04-toggl-help-timer.png) · 📷 [clockify-home](research/screens/04-clockify-home.png)
  - It's also possible from the phone. 🌐 [Toggl App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [Clockify App Store](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926)
  - research.md: Matrix, axis 1; Three common patterns, item 2. O3, O4.

**J2. When I think about my business, I want to know right away which work I haven't billed yet and which money I haven't received yet, so I can act before money slips away.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - Toggl keeps a separate "Uninvoiced work" tab and an "Overdue" tab. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl)
  - Productive: "See what's ready to bill and what's already invoiced". 🌐 [billing](https://productive.io/billing/)
  - Stripe has aging buckets. 🌐 [AR aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging)
  - "In none of the five is control on the first screen next to the timer." research.md: Three differences, item 3; Benchmark C1–C3; Conclusions, H1.

**J3. When I bill a client, I want the amount to be right the first time (only confirmed hours, the right rate and the client's currency and language, and nothing billed twice), so I can send it without checking and fixing it afterwards.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - Before drafting, Toggl warns about unapproved timesheets, a missing rate and currency mismatch. Invoiced time is locked so it can't be billed twice. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl)
  - Clockify lets you mark entries invoiced or uninvoiced in bulk. 🌐 [Clockify help](https://clockify.me/help/projects/invoicing)
  - Invoices come in the client's language: Stripe has 41 locales, and Clockify invoice labels can be translated. 🌐 [Stripe: customize](https://docs.stripe.com/invoicing/customize) · [Clockify help](https://clockify.me/help/projects/invoicing)
  - research.md: Matrix, axes 3 and 5; Conclusions, H7. O5, O16, O17.

**J4. When a client hasn't paid yet, I want them to be nudged and the payment to be noticed without me, so I can stop keeping track of who owes what by hand.**
- **Persona:** Solo biller (primary), Team biller.
- **Grew from:**
  - Payment reminders: Harvest, Stripe (before, on and after the due date), and Mercury (−7/−1/+1/+7 days). 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Stripe](https://docs.stripe.com/invoicing/automatic-collection) · [Mercury](https://mercury.com/releases?category=Invoicing)
  - Xero "stops sending reminders once payment arrives". 🌐 [Xero](https://www.xero.com/us/accounting-software/send-invoices/)
  - Doing this by hand is the status quo: in Toggl "paid" is marked by hand, and in Clockify payments are recorded by hand. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing)
  - research.md: Matrix, axis 4; Three differences, item 2; Benchmark, mechanism 3; Conclusions, H4. O13, O18.

**J5. When the team works on a project with a limited budget, I want to learn it's running out before it runs out, so I can change course in time.**
- **Persona:** Team biller.
- **Grew from:**
  - Budget alerts in Harvest and Bonsai. 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/time-tracking)
  - Productive: a warning before going over, "running low" and a run-out forecast. 🌐 [budgeting](https://productive.io/budgeting/) · [forecasting](https://productive.io/forecasting/)
  - research.md: Matrix, axis 3; Benchmark, C4; Conclusions, H5. O14.

## Emotional and social jobs

These are the least supported jobs. The sources are competitor messages and reviews from outside our audience.

**Emotional**

**E1. When I look at my numbers, I want to trust them and have the final say, so I can make decisions without double-checking.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - Xero: "you keep the final say" over reconciliation. 🌐 [Xero](https://www.xero.com/us/accounting-software/)
  - Stripe and Mercury: payments are matched to invoices automatically. 🌐 [Stripe](https://docs.stripe.com/invoicing/bank-transfer) · [Mercury](https://mercury.com/invoicing)
  - The brief: control. 📄 CLAUDE.md §2
  - research.md: Benchmark, C6 and C8. O15.

**E2. When I deal with the business side of my work, I want it not to feel like a chore that eats my time, so I can feel I'm spending my time on the work itself.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - Manual upkeep is the main criticism of YNAB in reviews (not our audience). 🗣 [FinanceBuzz](https://financebuzz.com/ynab-review) · 🗣 [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/)
  - The brief: less admin, "minutes, not hours". 📄 CLAUDE.md §1–2
  - research.md: Benchmark, "One that won't work"; Conclusions, H6. O11.

**Social**

**S1. When I bill a client for my hours, I want them to see what the amount is made of, so I can be seen as open about what I charge.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - Clockify can attach a time report to the invoice email. 🌐 [Clockify help](https://clockify.me/help/projects/invoicing)
  - Billable hours become line items (Harvest). 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments)
  - research.md: Matrix, axes 2 and 4.
  - **Limit:** the source is a feature. Whether clients or freelancers care about this: [?]

**S2. When my client pays me, I want them to be able to pay the way that's convenient for them, so I can be easy to work with.**
- **Persona:** Solo biller, Team biller.
- **Grew from:**
  - The Stripe hosted page gives a choice of "125+ payment methods". Harvest takes Stripe and PayPal. Bonsai takes card, bank transfer and more. 📷 [stripe-docs-hosted-page](research/screens/04-stripe-docs-hosted-page.png) · 🌐 [Stripe](https://docs.stripe.com/invoicing/hosted-invoice-page) · [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/invoicing)
  - research.md: Matrix, axis 4. O7.
  - **Limit:** how clients prefer to pay: [?]

---

## Hypotheses (no source in the research)

These aren't in the main list. They need checking in interviews.

| # | Job | Persona | Why it's a hypothesis |
|---|---|---|---|
| HJ1 | When a client is late with payment, I want to stop worrying about it, so I can sleep at night and plan my month. | Solo biller | The research has no data on fears (people.md, section 4). |
| HJ2 | When I send a client the bill, I want to look like a serious business, so I can be taken seriously and get paid on time. | Solo biller | No source. A "professional look" isn't in the research. |
| HJ3 | When I've logged my hours, I want not to be asked to redo them later, so I can work without interruptions. | Time tracker | The only basis is Toggl's warning about unapproved timesheets. What the member feels about it: [?] |
| HJ4 | When my time is tracked, I want it to be seen fairly and not as surveillance, so I can trust the team lead. | Time tracker | No data on how members relate to tracking (people.md). |
| HJ5 | When the team asks how their hours are counted, I want to show it clearly, so I can be seen as a fair lead. | Team biller | No source. |
| HJ6 | When a client asks about a contract or brief, I want to find it in seconds, so I can answer without searching. | Solo biller, Team biller | Only the brief ("Where's that contract?", CLAUDE.md §1). research.md has nothing about documents. |
| HJ7 | When I look at a finished project, I want to know whether it paid off, so I can decide how to price the next one. | Team biller | Only the brief (cost rate, CLAUDE.md §4). Not in research.md. |
| HJ8 | When I move from my current tools, I want to keep my history and clients, so I can switch without losing anything. | Solo biller, Team biller | No data on why or how people switch tools (people.md). |

---

## Wording check

- **The job statements don't name features.** Words checked and not used in the statements: timer, dashboard, tab, report, reminder, invoice, ledger, button, badge, status, approval, budget alert, PDF, Stripe, Organizer.
  - The statements say "hours captured", "bill a client", "money received", "nudged", "learn it's running out".
  - Features and products appear **only** in the "Grew from" lines, as evidence.
- **Every statement describes the person's progress** (from situation to outcome), not a way to do it.
  - "Budget" in J5 is the client's money limit for a project, not a product feature.
