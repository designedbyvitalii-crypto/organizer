# Jobs to be done

**Built from:** [personas.md](personas.md) and [research/research.md](../research.md). **Date:** 2026-12-26.
**Format:** "When [situation], I want to [motivation], so I can [outcome]."
**Personas** (names from the registry [personas.md](personas.md)): **Solo biller** (primary) · Team biller · Time tracker.

## Read this first

- **A job is in the main list only if it grew from research data.** Jobs without a source are in "Hypotheses" at the end.
- **The sources are competitor pages and screenshots, not people's words.** The research has no interviews and no reviews from our audience (see [people.md](people.md)).
  - So a source shows that the market builds for this job. Whether people really have it, and how much it matters to them, is unconfirmed.
- **Source marks:** 🌐 competitor page · 📷 screenshot · 🗣 review · 📄 brief (an assumption) · O# observation in [people.md](people.md).

---

## Main job

**M. When I've done paid work for a client, I want to turn the hours I worked into money received without extra effort, so I can be paid for all my time and get back to the work itself.**
- **Persona:** Solo biller (primary), Team biller.
- **Grew from:**
  - Harvest: "Over 70,000 companies use Harvest to turn tracked hours into paid invoices". 📷 [harvest-home](../screens/04-harvest-home.png) · 🌐 [getharvest.com](https://www.getharvest.com/)
  - Stripe: "Get paid faster…". 📷 [stripe-invoicing](../screens/04-stripe-invoicing.png)
  - The whole chain from time to payment takes many steps today: about 8 in Toggl, 6 in Clockify, and 6 required in Stripe. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing) · [Stripe docs](https://docs.stripe.com/invoicing/dashboard)
  - research.md: Matrix, axes 1–4; Patterns.

## Related jobs on the way to the main job

**J1. When I start or switch to work for a client, I want my hours to be captured as I go, so I can bill every hour I worked.**
- **Persona:** Time tracker, Solo biller.
- **Grew from:**
  - Every competitor opens on capturing time: Toggl's Timer page, and Clockify's "What are you working on?" + START. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](../screens/04-toggl-help-timer.png) · 📷 [clockify-home](../screens/04-clockify-home.png)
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
  - The Stripe hosted page gives a choice of "125+ payment methods". Harvest takes Stripe and PayPal. Bonsai takes card, bank transfer and more. 📷 [stripe-docs-hosted-page](../screens/04-stripe-docs-hosted-page.png) · 🌐 [Stripe](https://docs.stripe.com/invoicing/hosted-invoice-page) · [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/invoicing)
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

---

## JTBD matrix

**Importance scale:** 1 = nice to have · 2 = important · 3 = critical.

**What the cells show:**
- **[?]**: the job is this persona's, but research.md has no data on how important it is. There are no interviews, ratings or reviews from our audience (see [people.md](people.md)). That's why **no cell has a number**: any number would be a guess, and averages aren't used.
- **—**: by definition in [personas.md](personas.md), this persona doesn't do the job. For example, the Time tracker doesn't bill.
- **Source:** the research.md data showing this job belongs to the persona. It confirms the job, not its importance.
- **FEATURE:** the v1 module or feature from CLAUDE.md §4–5 that does the job.
- **COMPETITORS:** the five from the research.md matrix (Harvest, Bonsai, Toggl, Clockify, Stripe). ✅ does it, 🟡 partly or only claimed, ❌ doesn't.

### Jobs with a source

| Job | Solo biller (primary) | Team biller | Time tracker | Source (research.md) | FEATURE (v1) | COMPETITORS |
|---|---|---|---|---|---|---|
| **M** Turn worked hours into money received without extra effort | [?] | [?] | — (doesn't bill) | Harvest "turn tracked hours into paid invoices" 📷 [harvest-home](../screens/04-harvest-home.png). Steps from time to invoice: ~8 in Toggl, 6 in Clockify, 6 in Stripe 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Stripe](https://docs.stripe.com/invoicing/dashboard) | Invoices created from unbilled time in a couple of clicks; "Create invoice" from project, client and dashboard; sending by email / link / PDF; Stripe payment | 🟡 **All five do part of it, none do it without extra effort.** Toggl and Clockify end with a PDF and "paid" by hand. Stripe has no time. Harvest and Bonsai are full chain but the steps are data not confirmed (access restricted). 6–8 steps everywhere confirmed |
| **J1** Capture hours as I go | [?] | — (bills others' time) | [?] | Toggl Timer page 🌐 [docs](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](../screens/04-toggl-help-timer.png); Clockify START 📷 [clockify-home](../screens/04-clockify-home.png) | Time tracking: live timer, manual entry, weekly timesheet, billable/non-billable; hotkey start/stop; timer on mobile | ✅ Harvest, Bonsai, Toggl, Clockify. ❌ Stripe (no time) |
| **J2** Know right away what's unbilled and unpaid | [?] | [?] | — | Toggl "Uninvoiced work" / "Overdue" tabs 🌐 [docs](https://docs.toggl.com/invoicing-in-toggl); "In none of the five is control on the first screen" (research.md, Three differences, item 3) | Dashboard: unbilled hours/amount, unpaid and overdue invoices; unbilled in client and project cards | ❌ **Nobody on the first screen.** 🟡 Toggl has a separate tab, Clockify an "Invoiced" tag in reports, Stripe badges in the invoice list. Harvest and Bonsai only claim it, which is data not confirmed in the app |
| **J3** Bill right the first time (confirmed hours, right rate, client's currency and language, not twice) | [?] | [?] | — | Toggl warnings: unapproved timesheets, no rate, currency mismatch; invoiced time locked 🌐 [docs](https://docs.toggl.com/invoicing-in-toggl); Stripe 41 invoice locales 🌐 [customize](https://docs.stripe.com/invoicing/customize) | Rate cascade member → project → client; multi-currency; billable/non-billable; optional hour approval. **Invoice language per client: not in v1 scope** (H7) | 🟡 Toggl warns and locks. Clockify has manual invoiced/uninvoiced marks and translatable labels; multi-currency needs Pro. Stripe has languages but no time. Harvest invoice language: data not confirmed |
| **J4** Get paid without chasing | [?] | [?] | — | Reminders: Harvest, Stripe, Mercury; Xero stops reminders on payment 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Stripe](https://docs.stripe.com/invoicing/automatic-collection) · [Xero](https://www.xero.com/us/accounting-software/send-invoices/); "paid" by hand in Toggl and Clockify 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) | Statuses Draft → Sent → Viewed → Partially paid → Paid / Overdue; automatic reminders; Stripe payment; mobile: statuses and sending a reminder | 🟡 ✅ Stripe (reminders + automatic "paid", but no time). 🟡 Harvest and Bonsai have reminders and online payment; whether "paid" is automatic is data not confirmed. ❌ Toggl, Clockify (manual) |
| **J5** Learn the budget is running out before it does | [?] (H: only if projects have budgets) | [?] | — | Budget alerts: Harvest, Bonsai 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/time-tracking) | Project hour/money budget with warnings at 80% and 100%; "budgets at risk" on the dashboard | 🟡 Harvest and Bonsai claim alerts (data not confirmed in the app). Toggl has budgets on project dashboards (Starter). Clockify money budgets need Pro. ❌ Stripe |
| **E1** Trust my numbers and keep the final say | [?] | [?] | — | Xero "you keep the final say" 🌐 [Xero](https://www.xero.com/us/accounting-software/); automatic matching in Stripe 🌐 [bank transfer](https://docs.stripe.com/invoicing/bank-transfer) | "Paid" from Stripe payment; numbers built only from time entries, statuses and payments (H6) | 🟡 Stripe ✅ (automatic paid). Toggl and Clockify ❌ (manual). Harvest and Bonsai: data not confirmed |
| **E2** The business side shouldn't feel like a chore | [?] | [?] | [?] | YNAB reviews: manual upkeep is the main criticism 🗣 [FinanceBuzz](https://financebuzz.com/ynab-review) · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/) (not our audience) | No single feature: short flow, no mandatory rituals (H6) | [?] It can't be judged from public pages: data not confirmed |
| **S1** The client sees what the amount is made of | [?] | [?] | — | Clockify time report with the invoice email; Harvest line items from hours 🌐 [Clockify](https://clockify.me/help/projects/invoicing) · [Harvest](https://www.getharvest.com/features/invoicing-and-payments) | Invoices from unbilled time (hours become line items). **A time report for the client: not in v1 scope** | 🟡 Clockify ✅, Harvest ✅ (line items). Toggl, Bonsai: data not confirmed. ❌ Stripe (hours entered by hand) |
| **S2** The client pays the way that suits them | [?] | [?] | — | Stripe "125+ payment methods" 📷 [stripe-docs-hosted-page](../screens/04-stripe-docs-hosted-page.png); Harvest Stripe/PayPal; Bonsai card and bank transfer 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/invoicing) | Stripe payment + bank details on the invoice; public link | ✅ Stripe, Harvest, Bonsai. ❌ Toggl (PDF only). Clockify: data not confirmed |

### Hypothesis jobs (no source, so importance is unknown by definition)

These rows are here only to show which features rest on hypotheses alone.

| Job | Solo biller | Team biller | Time tracker | FEATURE (v1) | COMPETITORS |
|---|---|---|---|---|---|
| HJ1 Stop worrying about late payment | [?] | [?] | — | Reminders, overdue status (same as J4) | — (no job data) |
| HJ2 Look like a serious business | [?] | [?] | — | No single feature | — |
| HJ3 Not be asked to redo hours | — | — | [?] | Optional hour approval | Toggl warns about unapproved timesheets (the warning is for the biller) |
| HJ4 Tracking shouldn't feel like surveillance | — | — | [?] | Roles; a member doesn't see rates or invoices without access | data not confirmed |
| HJ5 Show the team how hours are counted | — | [?] | — | No single feature | data not confirmed |
| HJ6 Find a contract in seconds | [?] | [?] | — | **Documents** module (storage, tags, expiry dates, search) | Not in the research.md matrix: data not confirmed |
| HJ7 Know whether a project paid off | — | [?] | — | Member cost rate for margin | Not in the research.md matrix: data not confirmed |
| HJ8 Switch without losing history | [?] | [?] | — | Not in v1 scope (no import) | data not confirmed |

---

## Conclusion

### 3 jobs for the MVP core

**The criteria:** the job belongs to the primary persona (Solo biller), and the competitors from research.md don't do it, or do it only partly.

**Caveat:** the matrix has no importance numbers for the primary persona, only [?]. So "important" here rests on the **brief** (📄 CLAUDE.md §2–3: control, less admin, < 2 min to a sent invoice), not on research. This is a hypothesis to check in interviews.

1. **J2 Know right away what's unbilled and unpaid.**
   - Competitors: ❌. In none of the five is this on the first screen (research.md, Three differences, item 3).
   - It answers the brief's control. Hypothesis H1 in research.md.
2. **M Turn worked hours into money received without extra effort.**
   - Competitors: 🟡. Everyone does part of it, but it takes 6–8 steps in the three where it's confirmed (Toggl, Clockify, Stripe).
   - It answers the brief's "< 2 minutes" metric and less admin. Hypothesis H2.
3. **J4 Get paid without chasing.**
   - Competitors: 🟡. Among the time-tracking tools, Toggl and Clockify leave "paid" to be marked by hand. For Harvest and Bonsai, automatic "paid" is data not confirmed. Only Stripe does it fully, and it has no time.
   - It answers less admin and trust in the numbers (E1). Hypothesis H4.

**Not in the core, and why:**
- **J1** (capture hours) is already done by four of the five, so it's table stakes, not a difference.
- **J3** (bill right the first time) is partly done by Toggl.
- **J5** (budget) is mostly the Team biller's job.

### Features that are candidates for removal (they don't do any sourced job)

Features from CLAUDE.md §4–5 that no job with a source needs. These are only **candidates**. CLAUDE.md is not changed: removal is the PM's decision.

| Feature (v1) | Why it's a candidate | What could keep it |
|---|---|---|
| **Documents** module (storage, tags, expiry dates for contracts and NDAs, search) | It only serves HJ6, which has no source. research.md has nothing about documents | The brief's "Where's that contract?" (CLAUDE.md §1); check it in interviews |
| **Member cost rate for margin** | Only HJ7, which has no source | Agency owners (Team biller) in interviews |
| **Optional rounding (6/15 min)** | No job, with or without a source | data not confirmed |
| **Fixed-price projects and fixed billing** | All the jobs are about worked hours. No job is about a fixed price | Interviews: how many people bill a fixed price |
| **Configurable tax** | No job in research.md. Tax requirements are an open question (CLAUDE.md §8) | Likely a legal requirement for invoices; that's not a user job, so check it with a PM or lawyer, don't just remove it |
| **⌘K command palette** | No job. Hotkeys for start/stop serve J1, but ⌘K doesn't | data not confirmed |
| **"A member doesn't see rates or invoices without access"** | Only HJ4, which has no source | Agency owners in interviews |

**The opposite gap:** some jobs have a source but **no v1 feature**.
- **J3:** invoice language per client.
- **S1:** a time report for the client.
- They are not added to scope. That needs an explicit request (CLAUDE.md §12).
