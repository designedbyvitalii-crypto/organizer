# 04 · Competitor matrix

**Input:** the competitor list from [03-competitors.md](./03-competitors.md). No new search was done.
**Key task (CLAUDE.md):** track time on a project → turn it into an invoice → send it → see when it's paid.
**What matters most to the audience (CLAUDE.md):** **control** and less admin.
**Collected:** 2026-12-21, from public pages, help centres and App Store listings, plus Playwright screenshots in `research/screens/` (1440×900, logged out).

## Who we took and why

| # | Company | Group (03) | Why it's in the matrix |
|---|---|---|---|
| 1 | **Harvest** | HARD | The classic "time → invoice" tool. Invoicing is on every plan, including Free. It's our reference flow. |
| 2 | **Bonsai** | HARD | The closest match to our scope: all-in-one for freelancers. It puts invoicing behind a paid plan, which is a gap we can win on. |
| 3 | **Toggl Track** | SOFT | The timer benchmark. Invoicing is secondary but now exists on every plan, and it has an "Uninvoiced work" view. |
| 4 | **Clockify** | SOFT | A free time tracker with paid invoicing. It has an explicit "Import time and expenses" step inside the invoice, the closest analogue to our core flow. |
| 5 | **Stripe Invoicing** | ASPIRATIONAL | The style reference in our brief and the benchmark for the invoice → payment half. It has no time tracking. |

This covers all three groups: 2 HARD, 2 SOFT, 1 ASPIRATIONAL. Mercury and Qonto were left out because their invoicing is tied to a bank account and their public material on the flow is thinner. Linear and Timing were left out because they don't do invoices.

**Own-account screenshots (`research/screens/own/`):** the folder doesn't exist, so this item was skipped.
**Access restricted:**
- The logged-in apps of all five are behind login, so I didn't try to get in. Example: [04-harvest-app-login.png](../screens/04-harvest-app-login.png).
- The help centres of **Harvest** (support.getharvest.com) and **Bonsai** (help.hellobonsai.com) answer with a Cloudflare bot check (HTTP 403) to automated browsers. Their in-app steps can't be verified, and the cells below say "access restricted".

---

## Matrix

Sources are in brackets after each cell. 📷 marks a screenshot in `research/screens/`.

| Axis (for Organizer) | Harvest (HARD) | Bonsai (HARD) | Toggl Track (SOFT) | Clockify (SOFT) | Stripe Invoicing (ASPIRATIONAL) |
|---|---|---|---|---|---|
| **1. First screen: what you see before signup / first in the app** | **Site:** "Turn hours into insights" (the text version of the page says "…into profit", so the headline is A/B-tested or rotates), email field + "Get started for free", timer illustration, "Over 70,000 companies use Harvest to turn tracked hours into paid invoices". **App:** access restricted (login, and help centre behind 403). [📷 [harvest-home](../screens/04-harvest-home.png) · [getharvest.com](https://www.getharvest.com/)] | **Site:** "The unified platform for service businesses", "by Zoom" under the logo, one CTA "Try Bonsai for free", and a row of 12+ modules (CRM, Pipeline, Proposals…, Time tracking, Timesheets). Time is not the hero. **App:** access restricted. [📷 [bonsai-home](../screens/04-bonsai-home.png) · [hellobonsai.com](https://www.hellobonsai.com/)] | **Site:** "The time tracker millions trust", "Start tracking for free", desktop app downloads, a live "Exploring Toggl 0:00:08" timer widget, billable vs non-billable chart. **App:** the Timer page opens first, with a timer bar (description, project, tags, billable) and Calendar / List / Timesheet views. It shows only your own time. [📷 [toggl-home](../screens/04-toggl-home.png) · [docs: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](../screens/04-toggl-help-timer.png)] | **Site:** "The most popular time tracker for teams", "Start tracking time – it's free!", and an app mock: "What are you working on?" + Project + $ + START, with "EUR · Invoiced" tags on entries. **App:** Time Tracker per the mock. The Dashboard article wasn't read. [📷 [clockify-home](../screens/04-clockify-home.png) · [clockify.me](https://clockify.me/)] | **Site:** "Get paid faster with Stripe Invoicing – create and send invoices in minutes, no code", with an image of the hosted invoice page (amount, due date, currency and payment method choice). **App:** Dashboard Home with analytics and charts. Balances are a separate page. [📷 [stripe-invoicing](../screens/04-stripe-invoicing.png) · [stripe.com/invoicing](https://stripe.com/invoicing) · [docs: Dashboard basics](https://docs.stripe.com/dashboard/basics)] |
| **2. Key task: time on a project → invoice** | Timer or weekly timesheet → invoice "from timesheets", billable hours become line items. Marketing describes choosing the period and the work → line items → reviewing the draft. **Exact steps: access restricted** (help centre returns 403, and the create-invoice page now returns 404). Invoicing is on every plan, including Free (1 seat, 2 projects). [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · 📷 [harvest-invoicing](../screens/04-harvest-invoicing.png) · [03-competitors](./03-competitors.md)] | Timer or manual entry → "Generate invoices for billable time tracked in just one click", built from time entries, expenses and project data. **Exact steps: access restricted** (help centre returns 403). Invoicing needs **Essentials, from $19/user/mo**. Basic at $9 has time tracking only. [[time-tracking](https://www.hellobonsai.com/time-tracking) · [invoicing](https://www.hellobonsai.com/invoicing) · 📷 [bonsai-invoicing](../screens/04-bonsai-invoicing.png) · [pricing](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](../screens/04-bonsai-pricing.png)] | Timer (4 actions) → Bill → Invoices → New invoice → "From client work" → client and projects → period → tick hours, fees and expenses → review → draft → finalize: **about 8 steps** after a one-time setup. Alternatively, start from a Detailed or Summary report. Basic invoicing is on **every plan, including Free**. Saved rates need Starter. [[docs: Invoicing in Toggl](https://docs.toggl.com/invoicing-in-toggl) · 📷 [toggl-help-invoicing](../screens/04-toggl-help-invoicing.png)] | Invoices → Create invoice → client (currency, number, dates) → Create → **Import time and expenses** (project, period, display mode) → Import → review: **6 steps**. Alternatively Reports → filter by client → Create invoice: 5 steps. One-time: turn on Invoicing in Workspace settings. **Standard plan or higher, web app only.** [[help: Invoicing](https://clockify.me/help/projects/invoicing) · [help: invoice from reports](https://clockify.me/help/reports/create-invoice-from-reports) · 📷 [clockify-help-invoicing](../screens/04-clockify-help-invoicing.png)] | **No time tracking or hours import.** Hours are entered by hand as quantity × price. Invoices → Create → customer → item → quantity and price → delivery → Review → send: **6 required steps out of 11**. [[docs: Dashboard invoicing](https://docs.stripe.com/invoicing/dashboard) · 📷 [stripe-docs-create-invoice](../screens/04-stripe-docs-create-invoice.png)] |
| **3. Control: are unbilled, unpaid and budget visible right away?** | **Claimed, not verified.** The dashboard should show "unpaid bills" and pending payments. Budgets have live risk alerts. The iOS app shows the uninvoiced amount. In-app view: access restricted. [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · [getharvest.com](https://www.getharvest.com/) · [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)] | **Claimed, not verified.** Real-time status shows "what's billed, what's outstanding and what's projected". Budget alerts as limits approach. Billable/non-billable split. In-app view: access restricted. [[invoicing](https://www.hellobonsai.com/invoicing) · [time-tracking](https://www.hellobonsai.com/time-tracking)] | **Not on the first screen.** The Timer shows only your own time. **Uninvoiced work** tab with hours, fees and expenses not yet invoiced per client, plus a "Create invoice" button. **Overdue** tab. Warnings before drafting (unapproved timesheets, no rate, currency mismatch). Budgets on project dashboards. Starter and up. [[docs: Invoicing](https://docs.toggl.com/invoicing-in-toggl) · [pricing](https://toggl.com/track/pricing/)] | **Not on the first screen.** A green "Invoiced" tag on entries in the Detailed report. Bulk mark invoiced or uninvoiced. Invoice list filters by status and balance. Overdue status and reminders. Money budgets need Pro. [[help: Invoicing](https://clockify.me/help/projects/invoicing) · [pricing](https://clockify.me/pricing)] | **Partial.** Home is general analytics. The Invoices page has filter tabs and "Past due" / "Retrying" badges. Aging buckets (not yet due, 1–30 days…) appear only as a marketing image. There's no time, so nothing to say about unbilled hours. [[docs: manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices) · [stripe.com/invoicing](https://stripe.com/invoicing)] |
| **4. Completion: sending, payment, statuses** | Email to the client from Harvest, payment via **Stripe / PayPal**, late-payment reminders on a custom schedule, live statuses, recording payments, recurring invoices, sync to QuickBooks and Xero. [[features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)] | Online payment by card, bank transfer and more (Stripe), "Reminders and seen receipts", recurring billing, card on file, QuickBooks and Xero sync. Payment fees depend on the method. [[invoicing](https://www.hellobonsai.com/invoicing) · [pricing](https://www.hellobonsai.com/pricing)] | **PDF only: Toggl doesn't send it.** You download it and send it yourself. Paid or unpaid is **marked by hand**. Statuses: draft, final, paid, overdue, void. Invoiced time is locked, so it can't be billed twice. [[docs: Invoicing](https://docs.toggl.com/invoicing-in-toggl)] | Email from Clockify (link + 4-digit PIN to open the PDF, optional time report), or download the PDF. **No online payment was found.** Payments are recorded by hand (partial or full). Statuses: Unsent, Sent, Partially paid, Paid, Overdue, Void. [[help: Invoicing](https://clockify.me/help/projects/invoicing)] | Email with a link + **hosted invoice page** + PDF, "125+ payment methods", automatic reminders before, on or after the due date, Smart Retries. Statuses: draft, open, paid, void, uncollectible. Fee of 0.4–0.5% per paid invoice. [[docs: hosted page](https://docs.stripe.com/invoicing/hosted-invoice-page) · 📷 [stripe-docs-hosted-page](../screens/04-stripe-docs-hosted-page.png) · [docs: overview](https://docs.stripe.com/invoicing/overview) · [docs: reminders](https://docs.stripe.com/invoicing/automatic-collection) · [pricing](https://stripe.com/invoicing/pricing)] |
| **5. Interface language** | **English only** (iOS listing). Prices in USD. Invoice languages not found. [[App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846) · [pricing](https://www.getharvest.com/pricing)] | **English** (site footer). Invoices are multi-currency with "localized formatting". [[hellobonsai.com](https://www.hellobonsai.com/) · [invoicing](https://www.hellobonsai.com/invoicing)] | iOS: English, French, Japanese, Portuguese. Knowledge base in EN and FR. Full list of web-app languages not found. [[App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [docs.toggl.com](https://docs.toggl.com/)] | **EN, DE, ES, FR, PT** (web and iOS). Invoice labels can be translated (Translations tab). Multiple currencies need Pro. [[clockify.me](https://clockify.me/) · [App Store](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926) · [help: Invoicing](https://clockify.me/help/projects/invoicing)] | Dashboard web languages not found. Mobile app: 14 per the docs, 12 per the store listing. **Invoices and emails: 41 locales** (marketing says "25+"). [[docs: customize](https://docs.stripe.com/invoicing/customize) · [docs: basics](https://docs.stripe.com/dashboard/basics) · [App Store](https://apps.apple.com/app/apple-store/id978516833)] |

**Ratings, for context:**
- Harvest iOS: 4.5 (2.7K). The pricing page claims 4.8 from 12,000+ reviews, which doesn't match. [[App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)]
- Toggl Track (Legacy) iOS: 4.8 (9.6K). [[App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086)]
- Clockify iOS: 4.6 (4.8K). [[App Store](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926)]
- Stripe Dashboard iOS: 4.7 (69K). [[App Store](https://apps.apple.com/app/apple-store/id978516833)]
- Bonsai: the App Store page wasn't read. The site claims "1,020+ Reviews".

---

## Three common market patterns

1. **The same assembly pattern for an invoice from time:** client → period → which billable items (hours, fees, expenses) → a draft to review → finalize. Toggl, Clockify and Harvest all follow it, and Bonsai and Plutio promise it "in one click". Users already know this pattern, so our flow should keep it and make it shorter.
2. **The first screen sells "time = money", and the app starts with the timer.** Hero copy is about turning hours into money or insight, and the main CTA is "start free" with no card. Inside, the default screen is the timer (Toggl, Clockify), not the money picture.
3. **Invoice "life" after sending is standard:** draft → sent → paid / overdue / void, automatic overdue reminders, and protection from billing time twice (locked or "Invoiced" entries).

## Three differences

1. **Where invoicing sits in pricing:** free (Harvest Free, Toggl Free with manual amounts) or behind a paywall (Bonsai from $19, Clockify Standard+). Our v1 is free with invoices, which is a direct advantage over Bonsai and Clockify.
2. **How the task ends:** with **real payment** (Stripe hosted page, Harvest/Bonsai via Stripe or PayPal) or with **a PDF + "mark as paid" by hand** (Toggl, and Clockify with a PIN link). The second leaves the question "what's still unpaid?" to the user's memory.
3. **Where control lives:** a dedicated **Uninvoiced work / Overdue** tab (Toggl), a tag in reports (Clockify), a claimed dashboard (Harvest, Bonsai) or status badges and aging (Stripe). **None of them shows unbilled hours and unpaid money on the first screen together with the timer** (as far as public material shows). That's the gap for our "control".

## Three open questions for the PM

1. **Does v1 accept payment inside Organizer (Stripe hosted page, fee per payment) or only send a PDF/link with "mark as paid"?** This decides whether "Paid" is reliable and whether a free v1 carries payment fees.
2. **What's the first screen after login:** the timer (like Toggl and Clockify), money control (unbilled + unpaid + budgets, like a Stripe-style overview), or both on one dashboard? Choosing this decides how visible "control" is.
3. **Interface languages and invoice languages:** competitors' UIs are English-first, but Stripe localizes invoices into 41 locales and Clockify lets you translate invoice labels. Which first markets determine the invoice languages, the tax fields and the currencies? (This is still open in CLAUDE.md §8.)

---

## Screenshots (research/screens/, 2026-12-21, logged out)

| File | Page |
|---|---|
| 04-harvest-home.png | getharvest.com (with cookie banner) |
| 04-harvest-invoicing.png | getharvest.com/features/invoicing-and-payments |
| 04-harvest-app-login.png | Harvest sign-in: shows that the app is behind login |
| 04-bonsai-home.png | hellobonsai.com |
| 04-bonsai-pricing.png | hellobonsai.com/pricing |
| 04-bonsai-invoicing.png | hellobonsai.com/invoicing |
| 04-toggl-home.png | toggl.com/track |
| 04-toggl-help-invoicing.png | docs.toggl.com/invoicing-in-toggl (full page) |
| 04-toggl-help-timer.png | docs.toggl.com/overview-of-the-timer-page (full page) |
| 04-clockify-home.png | clockify.me |
| 04-clockify-help-invoicing.png | clockify.me/help/projects/invoicing (full page) |
| 04-stripe-invoicing.png | stripe.com/invoicing |
| 04-stripe-docs-create-invoice.png | docs.stripe.com/invoicing/dashboard (full page) |
| 04-stripe-docs-hosted-page.png | docs.stripe.com/invoicing/hosted-invoice-page (full page) |

Not captured: the help centres of Harvest and Bonsai (Cloudflare 403, access restricted) and the in-app screens of all five (behind login).
