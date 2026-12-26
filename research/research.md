# Research: Organizer

This brings together steps 03–06: [03-competitors](notes/03-competitors.md) · [04-matrix](notes/04-matrix.md) · [05-benchmark](notes/05-benchmark.md) · [06-patterns](notes/06-patterns.md).
**Date:** 2026-12-21. **Key task (CLAUDE.md):** track time on a project → turn it into an invoice → send it → see when it's paid. **What matters most to the audience:** control and less admin.

## Where the data comes from

| Source | What's in it | Marker |
|---|---|---|
| **Public pages** | Competitors' sites, pricing, help centres and docs, App Store listings, reviews. Playwright screenshots taken **logged out** (`screens/04-*.png`). | 🌐, 📷 |
| **Your own account** | **None.** The folder `research/screens/own/` didn't exist at step 04, so there are no screenshots or data from your account. [04-matrix](notes/04-matrix.md) | 👤 (not used) |

**All facts in this document come from public pages (🌐 / 📷).**
- Where a fact has no source, it says **"data not confirmed"**.
- The logged-in apps of all competitors are behind login, and nobody tried to get in.
- The Harvest and Bonsai help centres answered with a Cloudflare bot check (403): [04-matrix](notes/04-matrix.md), 📷 [harvest-app-login](screens/04-harvest-app-login.png).

---

## 1. COMPETITORS

**Matrix sample:**

| Company | Group | Why it's in the matrix |
|---|---|---|
| Harvest | HARD | The reference "time → invoice" flow |
| Bonsai | HARD | Closest to our scope |
| Toggl Track | SOFT | Timer benchmark |
| Clockify | SOFT | "Import time" inside the invoice |
| Stripe Invoicing | ASPIRATIONAL | Brief's style reference, invoice → payment |

The selection rationale is in [04-matrix](notes/04-matrix.md), and the full list of 15 is in [03-competitors](notes/03-competitors.md).

### Matrix (from step 04)

🌐 = link to a public page, 📷 = screenshot in `screens/`.

| Axis (for Organizer) | Harvest (HARD) | Bonsai (HARD) | Toggl Track (SOFT) | Clockify (SOFT) | Stripe Invoicing (ASPIRATIONAL) |
|---|---|---|---|---|---|
| **1. First screen: what you see before signup / first in the app** | **Site:** "Turn hours into insights" (the text version of the page says "…into profit", so the headline is A/B-tested or rotates), email field + "Get started for free", timer illustration, "Over 70,000 companies use Harvest to turn tracked hours into paid invoices". **App:** data not confirmed: access restricted (login, and help centre behind 403). [📷 [harvest-home](screens/04-harvest-home.png) · [getharvest.com](https://www.getharvest.com/)] | **Site:** "The unified platform for service businesses", "by Zoom" under the logo, one CTA "Try Bonsai for free", and a row of 12+ modules (CRM, Pipeline, Proposals…, Time tracking, Timesheets). Time is not the hero. **App:** data not confirmed: access restricted. [📷 [bonsai-home](screens/04-bonsai-home.png) · [hellobonsai.com](https://www.hellobonsai.com/)] | **Site:** "The time tracker millions trust", "Start tracking for free", desktop app downloads, a live "Exploring Toggl 0:00:08" timer widget, billable vs non-billable chart. **App:** the Timer page opens first, with a timer bar (description, project, tags, billable) and Calendar / List / Timesheet views. It shows only your own time. [📷 [toggl-home](screens/04-toggl-home.png) · [docs: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](screens/04-toggl-help-timer.png)] | **Site:** "The most popular time tracker for teams", "Start tracking time – it's free!", and an app mock: "What are you working on?" + Project + $ + START, with "EUR · Invoiced" tags on entries. **App:** Time Tracker per the mock. Dashboard: data not confirmed. [📷 [clockify-home](screens/04-clockify-home.png) · [clockify.me](https://clockify.me/)] | **Site:** "Get paid faster with Stripe Invoicing – create and send invoices in minutes, no code", with an image of the hosted invoice page (amount, due date, currency and payment method choice). **App:** Dashboard Home with analytics and charts. Balances are a separate page. [📷 [stripe-invoicing](screens/04-stripe-invoicing.png) · [stripe.com/invoicing](https://stripe.com/invoicing) · [docs: Dashboard basics](https://docs.stripe.com/dashboard/basics)] |
| **2. Key task: time on a project → invoice** | Timer or weekly timesheet → invoice "from timesheets", billable hours become line items. Marketing describes choosing the period and the work → line items → reviewing the draft. **Exact steps: data not confirmed: access restricted** (help centre returns 403, and the create-invoice page now returns 404). Invoicing is on every plan, including Free (1 seat, 2 projects). [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · 📷 [harvest-invoicing](screens/04-harvest-invoicing.png) · [03-competitors](notes/03-competitors.md)] | Timer or manual entry → "Generate invoices for billable time tracked in just one click", built from time entries, expenses and project data. **Exact steps: data not confirmed: access restricted** (help centre returns 403). Invoicing needs **Essentials, from $19/user/mo**. Basic at $9 has time tracking only. [[time-tracking](https://www.hellobonsai.com/time-tracking) · [invoicing](https://www.hellobonsai.com/invoicing) · 📷 [bonsai-invoicing](screens/04-bonsai-invoicing.png) · [pricing](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](screens/04-bonsai-pricing.png)] | Timer (4 actions) → Bill → Invoices → New invoice → "From client work" → client and projects → period → tick hours, fees and expenses → review → draft → finalize: **about 8 steps** after a one-time setup. Alternatively, start from a Detailed or Summary report. Basic invoicing is on **every plan, including Free**. Saved rates need Starter. [[docs: Invoicing in Toggl](https://docs.toggl.com/invoicing-in-toggl) · 📷 [toggl-help-invoicing](screens/04-toggl-help-invoicing.png)] | Invoices → Create invoice → client (currency, number, dates) → Create → **Import time and expenses** (project, period, display mode) → Import → review: **6 steps**. Alternatively Reports → filter by client → Create invoice: 5 steps. One-time: turn on Invoicing in Workspace settings. **Standard plan or higher, web app only.** [[help: Invoicing](https://clockify.me/help/projects/invoicing) · [help: invoice from reports](https://clockify.me/help/reports/create-invoice-from-reports) · 📷 [clockify-help-invoicing](screens/04-clockify-help-invoicing.png)] | **No time tracking or hours import.** Hours are entered by hand as quantity × price. Invoices → Create → customer → item → quantity and price → delivery → Review → send: **6 required steps out of 11**. [[docs: Dashboard invoicing](https://docs.stripe.com/invoicing/dashboard) · 📷 [stripe-docs-create-invoice](screens/04-stripe-docs-create-invoice.png)] |
| **3. Control: are unbilled, unpaid and budget visible right away?** | **Claimed; data not confirmed in the app.** The dashboard should show "unpaid bills" and pending payments. Budgets have live risk alerts. The iOS app shows the uninvoiced amount. In-app view: data not confirmed: access restricted. [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · [getharvest.com](https://www.getharvest.com/) · [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)] | **Claimed; data not confirmed in the app.** Real-time status shows "what's billed, what's outstanding and what's projected". Budget alerts as limits approach. Billable/non-billable split. In-app view: data not confirmed: access restricted. [[invoicing](https://www.hellobonsai.com/invoicing) · [time-tracking](https://www.hellobonsai.com/time-tracking)] | **Not on the first screen.** The Timer shows only your own time. **Uninvoiced work** tab with hours, fees and expenses not yet invoiced per client, plus a "Create invoice" button. **Overdue** tab. Warnings before drafting (unapproved timesheets, no rate, currency mismatch). Budgets on project dashboards. Starter and up. [[docs: Invoicing](https://docs.toggl.com/invoicing-in-toggl) · [pricing](https://toggl.com/track/pricing/)] | **Not on the first screen.** A green "Invoiced" tag on entries in the Detailed report. Bulk mark invoiced or uninvoiced. Invoice list filters by status and balance. Overdue status and reminders. Money budgets need Pro. [[help: Invoicing](https://clockify.me/help/projects/invoicing) · [pricing](https://clockify.me/pricing)] | **Partial.** Home is general analytics. The Invoices page has filter tabs and "Past due" / "Retrying" badges. Aging buckets (not yet due, 1–30 days…) appear only as a marketing image. There's no time, so nothing to say about unbilled hours. [[docs: manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices) · [stripe.com/invoicing](https://stripe.com/invoicing)] |
| **4. Completion: sending, payment, statuses** | Email to the client from Harvest, payment via **Stripe / PayPal**, late-payment reminders on a custom schedule, live statuses, recording payments, recurring invoices, sync to QuickBooks and Xero. [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)] | Online payment by card, bank transfer and more (Stripe), "Reminders and seen receipts", recurring billing, card on file, QuickBooks and Xero sync. Payment fees depend on the method. [[invoicing](https://www.hellobonsai.com/invoicing) · [pricing](https://www.hellobonsai.com/pricing)] | **PDF only: Toggl doesn't send it.** You download it and send it yourself. Paid or unpaid is **marked by hand**. Statuses: draft, final, paid, overdue, void. Invoiced time is locked, so it can't be billed twice. [[docs: Invoicing](https://docs.toggl.com/invoicing-in-toggl)] | Email from Clockify (link + 4-digit PIN to open the PDF, optional time report), or download the PDF. **Online payment: data not confirmed** (not described in help). Payments are recorded by hand (partial or full). Statuses: Unsent, Sent, Partially paid, Paid, Overdue, Void. [[help: Invoicing](https://clockify.me/help/projects/invoicing)] | Email with a link + **hosted invoice page** + PDF, "125+ payment methods", automatic reminders before, on or after the due date, Smart Retries. Statuses: draft, open, paid, void, uncollectible. Fee of 0.4–0.5% per paid invoice. [[docs: hosted page](https://docs.stripe.com/invoicing/hosted-invoice-page) · 📷 [stripe-docs-hosted-page](screens/04-stripe-docs-hosted-page.png) · [docs: overview](https://docs.stripe.com/invoicing/overview) · [docs: reminders](https://docs.stripe.com/invoicing/automatic-collection) · [pricing](https://stripe.com/invoicing/pricing)] |
| **5. Interface language** | **English only** (iOS listing). Prices in USD. Invoice languages: data not confirmed. [[App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846) · [pricing](https://www.getharvest.com/pricing)] | **English** (site footer). Invoices are multi-currency with "localized formatting". [[hellobonsai.com](https://www.hellobonsai.com/) · [invoicing](https://www.hellobonsai.com/invoicing)] | iOS: English, French, Japanese, Portuguese. Knowledge base in EN and FR. Full list of web-app languages: data not confirmed. [[App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [docs.toggl.com](https://docs.toggl.com/)] | **EN, DE, ES, FR, PT** (web and iOS). Invoice labels can be translated (Translations tab). Multiple currencies need Pro. [[clockify.me](https://clockify.me/) · [App Store](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926) · [help: Invoicing](https://clockify.me/help/projects/invoicing)] | Dashboard web languages: data not confirmed. Mobile app: 14 per the docs, 12 per the store listing. **Invoices and emails: 41 locales** (marketing says "25+"). [[docs: customize](https://docs.stripe.com/invoicing/customize) · [docs: basics](https://docs.stripe.com/dashboard/basics) · [App Store](https://apps.apple.com/app/apple-store/id978516833)] |

### Three common market patterns

1. **An invoice is assembled from time the same way:** client → period → billable items → draft to review → finalize.
   - Toggl: [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.
   - Clockify: [help](https://clockify.me/help/projects/invoicing) 🌐.
   - Harvest: "turn timesheets into invoices" [features](https://www.getharvest.com/features/invoicing-and-payments) 🌐. The exact steps are data not confirmed.
2. **The site sells "time = money", and the app opens on the timer.**
   - Harvest 📷 [home](screens/04-harvest-home.png).
   - Toggl 📷 [home](screens/04-toggl-home.png) and its first in-app screen, the Timer page [docs](https://docs.toggl.com/overview-of-the-timer-page) 🌐.
   - Clockify 📷 [home](screens/04-clockify-home.png).
3. **The invoice life after sending is standard:** draft → sent → paid / overdue / void, automatic reminders, protection against billing twice.
   - Toggl [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.
   - Clockify [help](https://clockify.me/help/projects/invoicing) 🌐.
   - Stripe [overview](https://docs.stripe.com/invoicing/overview) 🌐.
   - Harvest [features](https://www.getharvest.com/features/invoicing-and-payments) 🌐.

### Three differences

1. **Invoicing is free or behind a paywall.**
   - Free: Harvest Free [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing) 🌐; Toggl on every plan [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.
   - Paid: Bonsai from Essentials $19 [pricing](https://www.hellobonsai.com/pricing) 🌐 📷 [bonsai-pricing](screens/04-bonsai-pricing.png); Clockify from Standard [help](https://clockify.me/help/projects/invoicing) 🌐.
2. **The task ends with a real payment, or with a PDF and "mark as paid" by hand.**
   - Real payment: Stripe hosted page [docs](https://docs.stripe.com/invoicing/hosted-invoice-page) 🌐 📷 [stripe-docs-hosted-page](screens/04-stripe-docs-hosted-page.png); Harvest and Bonsai via Stripe or PayPal [Harvest](https://www.getharvest.com/features/invoicing-and-payments) 🌐 · [Bonsai](https://www.hellobonsai.com/invoicing) 🌐.
   - PDF and a manual mark: Toggl [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐; Clockify, where online payment is data not confirmed [help](https://clockify.me/help/projects/invoicing) 🌐.
3. **Where control lives:**
   - A separate Uninvoiced work / Overdue tab: Toggl [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.
   - An "Invoiced" tag in reports: Clockify [help](https://clockify.me/help/projects/invoicing) 🌐.
   - Badges and aging: Stripe [manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices) 🌐.
   - A dashboard that's only claimed: Harvest and Bonsai. That it exists in the app is data not confirmed.
   - **In none of the five is control on the first screen next to the timer**, judging by public material ([04-matrix](notes/04-matrix.md)). Whether this is true inside the apps is data not confirmed, because they're behind login.

---

## 2. BENCHMARK

### The dimension: **Control: are unbilled, unpaid and budget visible right away?**

This is axis 3 of the matrix, the weakest in the market ([04-matrix](notes/04-matrix.md)).

**What the person can't see:** right after login, the freelancer can't see on one screen how many hours they've worked but not billed, how much billed money is unpaid or overdue, and which project is about to blow its budget ([05-benchmark](notes/05-benchmark.md)).

**Criteria (1–5):**
- C1 Glanceability
- C2 Unbilled work
- C3 Unpaid and overdue
- C4 Early warning
- C5 Signal → action
- C6 Trust in the number
- C7 Proactive push
- C8 Effort to keep it true (because the brief pairs control with "less admin")

The scale descriptions are in [05-benchmark](notes/05-benchmark.md).

**Scores** (from step 05):
- "~" means the cell is partly unverified, and the unverified part is data not confirmed.
- For YNAB, "(analog)" means the criterion is scored on its equivalent.

| Criterion | Productive.io | Xero | Stripe | Mercury | YNAB |
|---|---|---|---|---|---|
| C1 Glanceability | 3~ (budget health per client is promised; default dashboards: data not confirmed) [[home](https://productive.io/)] | 4 (outstanding invoices + cash flow forecast on the dashboard) [[AR](https://www.xero.com/us/accounting-software/accounts-receivable/)] | 2 (Home is general analytics; aging is in Billing overview → Collections) [[basics](https://docs.stripe.com/dashboard/basics) · [aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging)] | 3~ ("one snapshot" of money and who owes; the screen itself: data not confirmed) [[home](https://mercury.com/) · [invoicing](https://mercury.com/invoicing)] | **5** (Ready to Assign at the top + colour on every category) [[colors](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md)] |
| C2 Unbilled work | **5** ("ready to bill vs invoiced" on every budget) [[billing](https://productive.io/billing/)] | 3 ("what needs to be invoiced" in Projects, Established plan only) [[projects](https://www.xero.com/us/accounting-software/track-projects/)] | 1 (no time tracking: hours are entered as quantity × price) [[docs](https://docs.stripe.com/invoicing/dashboard)] | 1 (no time tracking on the invoicing page) [[invoicing](https://mercury.com/invoicing)] | 4 (analog: Ready to Assign, money "without a job") [[basics](https://support.ynab.com/en_us/getting-started-ynab-basics-and-key-terms-BJCaIHaTZe.md)] |
| C3 Unpaid and overdue | 3~ (overdue via reports and AI; statuses: data not confirmed) [[billing](https://productive.io/billing/)] | 4 (outstanding at a glance, per client, DSO; aging: data not confirmed) [[invoices](https://www.xero.com/us/accounting-software/send-invoices/) · [dashboard](https://www.xero.com/us/accounting-software/dashboard/)] | **5** (6 aging buckets, drill-down by client/bucket, Past due badges) [[aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging) · [manage](https://docs.stripe.com/invoicing/dashboard/manage-invoices)] | 4 ("who owes you what", filters by status, due date and customer) [[invoicing](https://mercury.com/invoicing) · [Apr 2025](https://mercury.com/blog/inside-mercury/april-2025-product-updates)] | 5 (analog: red = overspent, yellow = underfunded) [[colors](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md)] |
| C4 Early warning | **5** (warning before going over, "running low", run-out forecast, time-logging cap) [[budgeting](https://productive.io/budgeting/) · [forecasting](https://productive.io/forecasting/)] | 4 (30–180 day cash forecast, budget vs actual, reminders before the due date) [[dashboard](https://www.xero.com/us/accounting-software/dashboard/) · [projects](https://www.xero.com/us/accounting-software/track-projects/)] | 4 (reminders before, on and after the due date, Smart Retries) [[collection](https://docs.stripe.com/invoicing/automatic-collection)] | 3 (schedule −7/−1/+1/+7 days for the client; for the owner: data not confirmed) [[releases](https://mercury.com/releases?category=Invoicing)] | 4 (yellow underfunded *before* the due date; targets calculate what's needed) [[underfunded](https://support.ynab.com/en_us/underfunded-a-guide-BJwPhQO09)] |
| C5 Signal → action | **5** (invoice straight from the budget; automatic by budget status) [[budgeting](https://productive.io/budgeting/) · [help](https://help.productive.io/en/articles/18523502-automating-invoice-creation-triggered-by-budget-status)] | 3 (Create Invoice from a project; a reminder button on the dashboard: data not confirmed) [[projects](https://www.xero.com/us/accounting-software/track-projects/)] | 4 (Send invoice / Charge customer / Change status on the invoice) [[send](https://docs.stripe.com/invoicing/send-email)] | 4 (one-click reminder, mark paid, payment link) [[invoicing](https://mercury.com/invoicing)] | 4 (Overspent focused view → move money) [[overspending](https://support.ynab.com/en_us/overspending-in-ynab-a-guide-ryWoxEyi.md)] |
| C6 Trust in the number | 4 (every number linked to its report; time entries in the budget; payments recorded by hand) [[forecasting](https://productive.io/forecasting/) · [payments](https://help.productive.io/en/articles/2179635-recording-invoice-payments)] | **5** (bank feed + auto-reconciliation, push "customer paid") [[xero](https://www.xero.com/us/accounting-software/) · [invoices](https://www.xero.com/us/accounting-software/send-invoices/)] | **5** (paid automatically, bank transfers matched by memo or amount) [[bank transfer](https://docs.stripe.com/invoicing/bank-transfer)] | **5** (incoming payments matched to invoices automatically) [[invoicing](https://mercury.com/invoicing)] | 4 (bank import + reconciliation, but categories are manual) [[features](https://www.ynab.com/features)] |
| C7 Proactive push | 4 (Pulse reports to Slack, time warnings, reminders to clients) [[pulse](https://help.productive.io/en/articles/6065837-sending-pulse-reports-to-slack)] | 4 (automatic reminders that stop on payment, push about payment) [[invoices](https://www.xero.com/us/accounting-software/send-invoices/)] | 3 (emails to the client; owner gets webhooks only) [[send](https://docs.stripe.com/invoicing/send-email)] | 3 (reminders and receipts to the client; for the owner: data not confirmed) [[releases](https://mercury.com/releases?category=Invoicing)] | 2 (only target reminders) [[goal tracking](https://www.ynab.com/features/goal-tracking)] |
| C8 Effort to keep it true | 3 (requires setting up budgets, rate cards and services, an agency tool) [[pricing](https://productive.io/pricing/)] | 3 (reconciliation needs confirming: "you keep the final say") [[xero](https://www.xero.com/us/accounting-software/)] | **5** (status changes through payment events) [[docs: overview](https://docs.stripe.com/invoicing/overview)] | **5** (bank-native, matching is automatic) [[invoicing](https://mercury.com/invoicing)] | **1** (manual categorizing and monthly assigning is the main criticism) [[FinanceBuzz](https://financebuzz.com/ynab-review) · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/)] |
| **Total / 40** | **32** | **30** | **29** | **28** | **29** |

### Top 3 mechanisms for the MVP

1. **"Ready to bill" with a "Create invoice" button next to it.**
   - **What:** unbilled hours and amount per client and project, on the dashboard and in client and project cards. The button creates an invoice with the client and period already filled in.
   - **Source:** Productive: "See what's ready to bill and what's already invoiced on every budget", "Invoice Straight From the Budget" [billing](https://productive.io/billing/) 🌐 · [budgeting](https://productive.io/budgeting/) 🌐. Toggl: the "Uninvoiced work" tab with "Create invoice" per client [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.
   - **Rationale:** it closes C2 and C5, which are the gap in the step 04 matrix, and it's the shortest path for the key task ([05-benchmark](notes/05-benchmark.md)).
2. **One colour language for "needs attention".**
   - **What:** overdue = red, due within 3 days = yellow, budget 80% = yellow, 100% = red. There's one "Needs attention" counter or filter on the first screen, and colour always comes with a text label (CLAUDE.md §7).
   - **Source:** YNAB: red = cash overspending, yellow = underfunded, plus the Overspent focused view [colors](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md) 🌐 · [focused views](https://support.ynab.com/en_us/focused-views-a-guide-BksnNYqLh.md) 🌐. Stripe: the "Past due" badge [manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices) 🌐. The 80% and 100% thresholds are from the brief (CLAUDE.md §4).
   - **Rationale:** it closes C1 and C4, so problems are visible before they happen. YNAB scores 5 on glanceability.
3. **A reminder schedule that stops itself, plus aging.**
   - **What:** reminders are turned on when the invoice is sent. "Paid" comes from the payment and stops the reminders. Unpaid money is grouped as not yet due / 1–30 / 31–60 / 60+.
   - **Source:** Mercury sends reminders 7 and 1 days before and 1 and 7 days after the due date [releases](https://mercury.com/releases?category=Invoicing) 🌐. Xero "stops sending reminders once payment arrives" [send invoices](https://www.xero.com/us/accounting-software/send-invoices/) 🌐. Stripe has aging buckets [AR aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging) 🌐 and automatic "paid" [bank transfer](https://docs.stripe.com/invoicing/bank-transfer) 🌐.
   - **Rationale:** it closes C3, C6 and C7 and removes manual chasing.

### One that won't work: YNAB's manual "give every dollar a job" ritual

YNAB shows its state best of all (C1 = 5) only because the user keeps it correct by hand. Categorizing every transaction and assigning money every month is the main criticism in reviews: [FinanceBuzz](https://financebuzz.com/ynab-review) 🌐 · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/) 🌐.

For us, the equivalent would be distributing hours to budgets by hand and "closing out" periods. That contradicts "less admin" and "minutes, not hours" (CLAUDE.md §1). We take YNAB's **way of showing** the state, not **its upkeep**.

---

## 3. PATTERNS

### The chosen key-task pattern: **2. Running "ready to bill" ledger**

**How it works:**
- Every billable entry immediately adds to a running "ready to bill" balance per client and project.
- "Create invoice" next to the balance produces a draft that's already filled in.
- Invoiced entries leave the ledger and are locked ([06-patterns](notes/06-patterns.md)).

**Seen in:**
- Productive [billing](https://productive.io/billing/) 🌐.
- Toggl "Uninvoiced work" [docs](https://docs.toggl.com/invoicing-in-toggl) 🌐.

**Why it suits our context in particular:**
1. **It closes the market's weakest spot, control,** which is what matters most to the audience. Nobody keeps unbilled work on the first screen ([04-matrix](notes/04-matrix.md), [05-benchmark](notes/05-benchmark.md)).
2. **It's the shortest path for the key task.**
   - The alternatives take more steps: about 8 in Toggl ([docs](https://docs.toggl.com/invoicing-in-toggl) 🌐), 6 in Clockify ([help](https://clockify.me/help/projects/invoicing) 🌐) and 6 required in Stripe ([docs](https://docs.stripe.com/invoicing/dashboard) 🌐).
   - The ledger needs **2–3 actions**. This is a design estimate, data not confirmed until a prototype is tested.
   - It fits the brief's metric of < 2 minutes from tracked time to a sent invoice (CLAUDE.md §3), and the rule that "Create invoice" is available from the project, the client and the dashboard (CLAUDE.md §7).
3. **It fits many clients and teams.**
   - A per-client balance scales better than a single "billing day".
   - Optional approval (CLAUDE.md §4) becomes an "approved / pending" split of the same ledger.
   - The member → project → client rate cascade gives money in the balance from the first entry.

**Second, under a condition:** automatic billing cycles, for clients with a stable cadence. They only ever create a draft, never send on their own. This is after the MVP, because recurring invoices are on the "Later" list ([06-patterns](notes/06-patterns.md)).

**Doesn't fit:** invoice-first. It reverses the chain and brings back retyping hours; it's the status quo the brief replaces ([06-patterns](notes/06-patterns.md)).

---

## 4. CONCLUSIONS: gaps → hypotheses

| # | Gap | Hypothesis | Comes from |
|---|---|---|---|
| H1 | Nobody shows unbilled, unpaid and budget **on the first screen** next to the timer. | **If** the dashboard puts the timer, "ready to bill", "unpaid / overdue" and "budgets at risk" together, **then** the user answers the brief's three questions ("how many hours?", "what's unpaid?", and budget) without opening reports. **Check:** time to answer on the prototype is < 10 s. Baseline: data not confirmed. | COMPETITORS (difference 3), BENCHMARK (C1, C2) |
| H2 | Getting from time to an invoice takes 6–8 steps on billing day (pull pattern). | **If** invoices are created by one click from the "ready to bill" ledger with the client and period filled in, **then** time from tracked hours to a sent invoice is < 2 minutes (CLAUDE.md §3). **Check:** timed test on the prototype. | PATTERNS, COMPETITORS (pattern 1) |
| H3 | Invoicing is behind a paywall for Bonsai and Clockify. | **If** invoices are free in v1, **then** freelancers on Clockify Free and Bonsai Basic will try Organizer for invoicing. **Check:** share of new users who send an invoice in the first week (CLAUDE.md §3). The size of that audience is data not confirmed. | COMPETITORS (difference 1) |
| H4 | In Toggl and Clockify the task ends with a PDF and "paid" marked by hand. | **If** "paid" comes from a payment (Stripe hosted page) and stops reminders itself, **then** users trust the status more and spend less time on manual chasing. **Check:** share of statuses changed by hand, and share of overdue invoices. The effect is data not confirmed. | COMPETITORS (difference 2), BENCHMARK (mechanism 3) |
| H5 | Budget and overdue warnings arrive late or sit in separate reports. | **If** one colour language (80%/100% budgets, overdue and due soon) and a "Needs attention" counter are on the first screen, **then** fewer projects go over budget unnoticed and fewer invoices go overdue. **Check:** on the prototype, does the user find the problem project in one glance? | BENCHMARK (mechanism 2, C4) |
| H6 | Control that needs manual upkeep (YNAB) is criticized as time-consuming. | **If** control is built only from data that already exists (time entries, statuses, payments) with no mandatory "close the period" rituals, **then** weekly active tracking holds (CLAUDE.md §3). **Check:** don't add rituals in v1, and compare retention if one is introduced later. | BENCHMARK (one that won't work) |
| H7 | Interfaces are English-first: Harvest and Bonsai have English only, while Stripe localizes invoices into 41 locales. | **If** the UI is English and invoice language and currency are set per client, **then** that covers international clients without localizing the whole interface in v1. First markets are data not confirmed (CLAUDE.md §8). | COMPETITORS (axis 5) |

---

## 5. Follow-up research after personas

**Question #1** from [personas-review](notes/personas-review.md): *What exactly do people complain about in the chain "tracked time → invoice → sent → paid" in today's tools, and which step gets the most complaints?*
**Date:** 2026-12-26.
**Method:** WebFetch, only in the places the review named. Nobody logged in anywhere. Quotes are verbatim, without reviewer names.

### Where we looked and what we got

| Source | Result | Marker |
|---|---|---|
| **App Store reviews:** Toggl Track, Clockify, Harvest, Stripe Dashboard | About 150 reviews per app: the 100 most recent plus 50 most helpful, from Apple's public review feed. Matched to the chain: Toggl 23, Clockify 18, Harvest 47, Stripe 63 | 🗣 |
| **Google Play:** the same 4 apps | The pages returned empty (HTTP 200, no content). **Reviews: data not confirmed: access restricted.** Only the listing ratings were visible: Toggl 4.6 (26.4K), Clockify 4.6 (3.14K), Harvest 4.0 (3.4K), Stripe 4.1 (34K) | — |
| **Forums:** forum.clockify.me | 9 threads read in full, and 6 more seen in search | 🗣 |
| **Forums:** Reddit r/freelance | **Blocked for automated access.** No data | — |
| **Social media comments:** X (Toggl, Clockify, Harvest), Facebook (Clockify), LinkedIn (Toggl), Instagram (Bonsai) | **Access restricted:** X returned 402. Facebook showed no content. LinkedIn and Instagram are behind login | — |
| **Bonsai** | research.md has no App Store link for it, and its help centre returns 403. **Data not confirmed** | — |

**Feeds** (pages 1–2 of most recent, plus most helpful):
- Toggl: [mostrecent p1](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1291898086/sortby=mostrecent/json) · [p2](https://itunes.apple.com/us/rss/customerreviews/page=2/id=1291898086/sortby=mostrecent/json) · [mosthelpful](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1291898086/sortby=mosthelpful/json)
- Clockify: [p1](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1304431926/sortby=mostrecent/json) · [p2](https://itunes.apple.com/us/rss/customerreviews/page=2/id=1304431926/sortby=mostrecent/json) · [mosthelpful](https://itunes.apple.com/us/rss/customerreviews/page=1/id=1304431926/sortby=mosthelpful/json)
- Harvest: [p1](https://itunes.apple.com/us/rss/customerreviews/page=1/id=355395846/sortby=mostrecent/json) · [p2](https://itunes.apple.com/us/rss/customerreviews/page=2/id=355395846/sortby=mostrecent/json) · [mosthelpful](https://itunes.apple.com/us/rss/customerreviews/page=1/id=355395846/sortby=mosthelpful/json)
- Stripe: [p1](https://itunes.apple.com/us/rss/customerreviews/page=1/id=978516833/sortby=mostrecent/json) · [p2](https://itunes.apple.com/us/rss/customerreviews/page=2/id=978516833/sortby=mostrecent/json) · [mosthelpful](https://itunes.apple.com/us/rss/customerreviews/page=1/id=978516833/sortby=mosthelpful/json)

**Limits of this data:**
- Reviews lean towards unhappy users.
- The sample is small: about 150 per app.
- We don't know who the authors are: solo or team, freelancer or not.
- Stripe reviewers are any kind of merchant, not only freelancers.
- These are **signals, not shares of the audience.** The counts below are our classification of the matched quotes.

### What people complain about, by step

| Step | What they complain about | Signal in the sample | Verbatim quotes 🗣 |
|---|---|---|---|
| **1. Capturing time** | **Lost, deleted or "cut" entries, and a forgotten timer.** This is the most frequent in-chain complaint about the three time trackers | ~27 quotes (Toggl, Clockify, Harvest) | Toggl: "it deleted my history of an entire project." · Clockify: "Lost all the data." · Harvest: "Harvest cut my tracked hours by 50%." · Harvest: "Sometimes I forget to stop a timer" · Toggl: "suddenly realize I have forgotten to start timer" |
| **2. Rates and amounts** | **Rates behind a paywall, several rates per client or project, and fear of billing wrong** | ~12 quotes | Clockify: "now I can’t set my billable rates." · Toggl: "if you change client rates you need to upgrade." · Harvest: "making me paranoid I’m going to bill time incorrectly to the wrong client." · Clockify: "two different billing rates for the same client" |
| **3. Seeing what to bill and what's earned** | **They can't see who to bill, how much is earned, or invoices per client** | ~8 quotes + 2 forum threads | Clockify: "Useless if I want to see how much I’m earning along with tracking my hours" · Clockify: "so I know who to bill how much time." · Harvest: "to see hours, projects, or invoices per client." · Forum: "I’m looking for a running total of the invoice values" |
| **4. Creating the invoice** | **Mixed.** In Harvest and Toggl people **praise** how easy it is. Complaints are about the result (no usable table, no dates), the paywall, and working around it in another tool. **Nobody complained about the number of steps** | ~6 complaints, ~10 praise | Praise, Toggl: "When it comes time to invoice clients it’s a cinch" · Praise, Harvest: "Creating and sending invoices is also quick and easy." · Complaint, Clockify: "it doesn’t output any usable data table to submit to a client" · Workaround, Clockify: "manually create invoices in Wave with that Excel data" · Forum: "Instead of upgrading for the invoice feature I am opting to manually create Stripe Invoices based on my tracked time." |
| **5. Sending** | **Invoices need to go to several people at the client.** People forward the PDF by hand | 1 forum thread, 5 user posts | Forum: "Most of my clients require sending invoices to a manager and Accounts Receivable." · "Right now, I have to download PDFs and send them manually for this one client." · "I have given up on this feature." |
| **6. "Paid": in a time tracker** | **No way for the client to pay, reminders by hand, and paid versus owed kept in a separate app** | 5 forum threads | Forum: "want something simple and easy for my clients to initiate payments." · Staff: "you’ll need to send the file to your client and arrange the payment" · Forum: "I’d prefer to set the schedule if at all possible, ideally customized to each client." · Forum: "I wouldn’t have to use a separate app to keep track of how much I’ve charged the client" |
| **6. "Paid": through a payment processor (Stripe)** | **"Paid" doesn't mean the money has arrived.** Funds are held and payouts are slow, fees and disputes come up, and there's no notice of payment | ~60 quotes (most of the Stripe sample) | "it takes absolutely forever for the money to be transferred in to your account!" · "they hold funds for days" · "they notify you for everything except when you get paid." · "This app used to be useful for tracking who paid you." |

**Also found, outside question #1:**
- **The client sees what they pay for.** Harvest: "I even enclose a snapshot of the pie chart of time usage when I send my invoices." Harvest: "helps my clients understand my efforts in serving their needs when the billing happens."
- **Rounding:** "The way our contracts are designed we track and invoice based on rounded time values." (Clockify forum, [search](https://forum.clockify.me/search.json?q=invoice), topic 1730).
- **Solo and team users both describe themselves:**
  - Solo: "Sole Proprietor Loves This App" and "Great Tool for Solopreneurs" (titles), and in the forum: "I’m an independent contractor".
  - Team: "sometimes employees forget to submit their time sheet before they leave work". Forum: "we have various bill rates based on project and resources".
  - **The shares are still data not confirmed.**
- **Harvest pricing:** 13 of the 50 most recent reviews are about a subscription price increase, for example "2027 pricing is jumping 4x what we had been accustomed to". This is outside the chain, but it's about the paywall (H3).

**Forum threads** (forum.clockify.me):
- [payments integration](https://forum.clockify.me/t/feature-request-payments-integration-for-invoices-module/1941)
- [recommended for payments](https://forum.clockify.me/t/recommended-for-payments/9373)
- [balance tracker](https://forum.clockify.me/t/balance-tracker-for-how-much-client-has-paid-vs-owes/3357)
- [past due reminders](https://forum.clockify.me/t/past-due-invoice-reminder-emails/3565)
- [invoiced amounts per project](https://forum.clockify.me/t/tracking-invoiced-amounts-for-a-project/3426)
- [multiple emails](https://forum.clockify.me/t/is-there-a-way-to-send-invoices-to-multiple-email-addresses/1900)
- [invoiced status lost on CSV import](https://forum.clockify.me/t/invoiced-status-not-imported-after-csv-import/3710)
- [invoice first](https://forum.clockify.me/t/invoice-first-then-track-time/3620)
- [tag as invoiced/paid](https://forum.clockify.me/t/tag-entries-as-invoiced-or-paid/168)

### Answer to question #1

1. **The step with the most complaints about time trackers is capturing time:** lost entries and a forgotten timer. Not the invoice.
2. **"Many steps to an invoice" is not confirmed as a pain.** Harvest and Toggl users praise how easy invoicing is. The complaints are about the paywall, the form of the result, and moving to another tool.
3. **Confirmed pains near the end of the chain:**
   - the client can't pay from the invoice;
   - reminders are set by hand;
   - "paid versus owed" is tracked outside the tool;
   - sending to several recipients isn't possible.
4. **The "paid" step through a payment processor has its own pain:** the gap between "paid" and "the money is in my account".

### What this changes in the hypotheses (section 4)

- **H2** (one click from the ledger → < 2 min) **loses its main argument.** People don't complain about the steps. The metric stays, but it's not the main difference from competitors.
- **H4** ("paid" from the payment) **is refined.** Users want the client to be able to pay from the invoice (Clockify forum). But "paid" through a processor doesn't mean the money has arrived (Stripe reviews). So the status has to show when the money actually arrives.
- **New hypothesis H8.** **If** tracked time can't be lost (protection from deletion, a reminder about a forgotten or running timer, entries kept when offline), **then** people trust the "ready to bill" amount. **Check:** whether the prototype protects against the cases from the reviews. Source: the step 1 quotes above.

**Sources:** the links in the text. Full source lists are in [03](notes/03-competitors.md), [04](notes/04-matrix.md) and [05](notes/05-benchmark.md).
