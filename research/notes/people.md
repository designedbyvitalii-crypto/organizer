# People: what the research says about them

**Source:** only [research/research.md](../research.md), which brings together steps 03–06. **Date:** 2026-12-26.

## Read this first

- **research.md has no direct data about people.** It has no interviews, surveys or support tickets, and no user reviews of the five competitors in the matrix.
  - The only reviews are two third-party reviews of **YNAB**, which is a personal budgeting app, so its users aren't our audience.
- **Almost everything below is what competitors say about their users, or what their features show they design against.** It tells us about the market, not about the people themselves.
  - Each observation says what the source literally says. Conclusions about people that the source doesn't support go to the list of what we don't know.
- **No data from your own account (👤).** The folder `research/screens/own/` doesn't exist.

**Evidence types:**
- 🗣 **Review**: a third-party review.
- 🌐 **Competitor page**: the competitor's own words (site, pricing, help, docs, App Store).
- 📷 **Screenshot**: a public page, taken logged out (`research/screens/`).
- 📄 **Brief**: a CLAUDE.md assumption that research.md quotes. It's an assumption, not a research finding.

Under each observation, **"In research.md"** gives the section it was taken from.

---

## 1. Who uses the product

**O1. The tools count their users as "companies" and "millions", without saying who these people are.**
- Harvest: "Over 70,000 companies use Harvest to turn tracked hours into paid invoices". 📷 [harvest-home](../screens/04-harvest-home.png) · 🌐 [getharvest.com](https://www.getharvest.com/)
- Toggl: "The time tracker millions trust". 📷 [toggl-home](../screens/04-toggl-home.png)
- Clockify: "The most popular time tracker for teams". 📷 [clockify-home](../screens/04-clockify-home.png) · 🌐 [clockify.me](https://clockify.me/)
- In research.md: Matrix, axis 1.

**O2. Competitors present their users as businesses and teams, not only as solo freelancers.**
- Bonsai: "The unified platform for service businesses". 📷 [bonsai-home](../screens/04-bonsai-home.png) · 🌐 [hellobonsai.com](https://www.hellobonsai.com/)
- Clockify: "…for teams". 📷 [clockify-home](../screens/04-clockify-home.png)
- Pricing is per user: Bonsai Essentials is $19/user/mo. 🌐 [pricing](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](../screens/04-bonsai-pricing.png)
- Harvest Free is 1 seat and 2 projects. 🌐 [features/invoicing-and-payments](https://www.getharvest.com/features/invoicing-and-payments) · 🌐 [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing)
- In research.md: Matrix, axes 1 and 2; Three differences, item 1.

**O3. In teams, the person who tracks time and the person who approves or bills it can be different people.**
- Toggl warns before drafting an invoice when there are "unapproved timesheets". 🌐 [docs: Invoicing in Toggl](https://docs.toggl.com/invoicing-in-toggl)
- Toggl's Timer page shows only your own time. 🌐 [docs: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](../screens/04-toggl-help-timer.png)
- In research.md: Matrix, axes 1 and 3.

**O4. Competitors offer mobile apps, and one of them shows money on mobile.**
- The Harvest iOS app shows the uninvoiced amount. 🌐 [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)
- Toggl, Clockify and Stripe also have iOS apps. 🌐 [Toggl](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [Clockify](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926) · [Stripe](https://apps.apple.com/app/apple-store/id978516833)
- In research.md: Matrix, axes 3 and 5.

**O5. Invoices are translated into more languages than the interfaces are.**
- Harvest is English only (iOS listing). 🌐 [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)
- Toggl iOS: EN, FR, JA, PT. Clockify: EN, DE, ES, FR, PT. 🌐 [Toggl App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [clockify.me](https://clockify.me/)
- Stripe invoices and emails: 41 locales. Clockify invoice labels can be translated. Bonsai has "localized formatting". 🌐 [Stripe docs: customize](https://docs.stripe.com/invoicing/customize) · [Clockify help](https://clockify.me/help/projects/invoicing) · [Bonsai invoicing](https://www.hellobonsai.com/invoicing)
- In research.md: Matrix, axis 5; Conclusions, H7.

## 2. Who pays

There are two payers: the freelancer or team pays for the tool, and their client pays the invoice.

**O6. Paying for the tool: invoicing is often behind a paywall, while time tracking is free or cheap.**
- Bonsai: Basic at $9 has time tracking only. Invoicing needs Essentials, from $19/user/mo. 🌐 [pricing](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](../screens/04-bonsai-pricing.png)
- Clockify: invoicing needs the Standard plan or higher. 🌐 [help: Invoicing](https://clockify.me/help/projects/invoicing)
- Harvest: invoicing is on every plan, including Free. 🌐 [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing)
- Toggl: basic invoicing is on every plan, and saved rates need Starter. 🌐 [docs: Invoicing in Toggl](https://docs.toggl.com/invoicing-in-toggl)
- In research.md: Matrix, axis 2; Three differences, item 1; Conclusions, H3.

**O7. Paying the invoice: either the client pays online, or the freelancer records the payment by hand.**
- Online: the Stripe hosted invoice page shows the amount, due date and currency, with a choice of "125+ payment methods". 📷 [stripe-invoicing](../screens/04-stripe-invoicing.png) · 📷 [stripe-docs-hosted-page](../screens/04-stripe-docs-hosted-page.png) · 🌐 [docs: hosted page](https://docs.stripe.com/invoicing/hosted-invoice-page)
- Harvest takes payment via Stripe and PayPal. Bonsai takes card, bank transfer and more. 🌐 [Harvest features](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai invoicing](https://www.hellobonsai.com/invoicing)
- By hand: in Toggl the PDF is sent by the freelancer and "paid" is marked by hand. In Clockify payments are recorded by hand. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing)
- In research.md: Matrix, axis 4; Three differences, item 2.

**O8. Clients sometimes pay part of an invoice.**
- Clockify has a "Partially paid" status and records partial or full payments. 🌐 [help: Invoicing](https://clockify.me/help/projects/invoicing)
- In research.md: Matrix, axis 4.

**O9. Someone pays a fee on each payment.**
- Stripe charges 0.4–0.5% per paid invoice. 🌐 [pricing](https://stripe.com/invoicing/pricing)
- Bonsai payment fees depend on the method. 🌐 [pricing](https://www.hellobonsai.com/pricing)
- In research.md: Matrix, axis 4.

## 3. What drives them, and what puts them off

**O10. Competitors sell "time = money" and "get paid faster". This is what they believe drives people, not something people said.**
- Harvest: "Turn hours into insights", or "…into profit" in the page text, so the headline is A/B-tested or rotates. 📷 [harvest-home](../screens/04-harvest-home.png) · 🌐 [getharvest.com](https://www.getharvest.com/)
- Stripe: "Get paid faster with Stripe Invoicing – create and send invoices in minutes, no code". 📷 [stripe-invoicing](../screens/04-stripe-invoicing.png) · 🌐 [stripe.com/invoicing](https://stripe.com/invoicing)
- Bonsai: "Generate invoices for billable time tracked in just one click". 🌐 [time-tracking](https://www.hellobonsai.com/time-tracking)
- In research.md: Matrix, axes 1 and 2; Three common patterns, item 2.

**O11. Manual upkeep puts people off. This is the only data that comes from reviews.**
- For YNAB, categorizing every transaction and assigning money every month is the main criticism in reviews. 🗣 [FinanceBuzz](https://financebuzz.com/ynab-review) · 🗣 [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/)
- **Limit:** these are people who budget their personal money, not freelancers.
- In research.md: Benchmark, C8 and "One that won't work"; Conclusions, H6.

**O12. "Control and less admin" is an assumption from the brief, not a finding.**
- research.md quotes it from CLAUDE.md. 📄
- Research doesn't confirm it with data from people. The only indirect sign is O11.
- In research.md: the header ("What matters most to the audience").

## 4. What they fear

research.md has **no** statements of fear from people. It only shows what competitors build protection against.

**O13. Competitors build protection against late payment.**
- Harvest: late-payment reminders on a custom schedule. 🌐 [features](https://www.getharvest.com/features/invoicing-and-payments)
- Bonsai: "Reminders and seen receipts". 🌐 [invoicing](https://www.hellobonsai.com/invoicing)
- Stripe: automatic reminders before, on or after the due date, plus Smart Retries. 🌐 [docs: reminders](https://docs.stripe.com/invoicing/automatic-collection)
- Mercury: reminders 7 and 1 days before and 1 and 7 days after the due date. 🌐 [releases](https://mercury.com/releases?category=Invoicing)
- Xero "stops sending reminders once payment arrives". 🌐 [send invoices](https://www.xero.com/us/accounting-software/send-invoices/)
- Overdue / Past due statuses: Toggl, Clockify, Stripe. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing) · [Stripe: manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices)
- In research.md: Matrix, axes 3 and 4; Benchmark, C4, C7 and mechanism 3.

**O14. Competitors build protection against going over budget.**
- Harvest: live budget risk alerts. 🌐 [features](https://www.getharvest.com/features/invoicing-and-payments)
- Bonsai: budget alerts as limits approach. 🌐 [time-tracking](https://www.hellobonsai.com/time-tracking)
- Productive: a warning before going over, "running low", and a run-out forecast. 🌐 [budgeting](https://productive.io/budgeting/) · [forecasting](https://productive.io/forecasting/)
- In research.md: Matrix, axis 3; Benchmark, C4.

**O15. A competitor stresses that the person keeps the final say over the numbers.**
- Xero: reconciliation needs confirming, "you keep the final say". 🌐 [xero.com](https://www.xero.com/us/accounting-software/)
- In research.md: Benchmark, C8.

## 5. Where they make mistakes

research.md has no data on actual mistakes or how often they happen. Below are the mistakes that competitors check for, or the places where data is kept by hand.

**O16. Before an invoice, Toggl checks for three mistakes: unapproved timesheets, no rate, and currency mismatch.**
- 🌐 [docs: Invoicing in Toggl](https://docs.toggl.com/invoicing-in-toggl)
- In research.md: Matrix, axis 3.

**O17. Billing the same time twice: competitors guard against it or let people fix it by hand.**
- Toggl locks invoiced time so it can't be billed twice. 🌐 [docs](https://docs.toggl.com/invoicing-in-toggl)
- Clockify has an "Invoiced" tag on entries and lets you mark entries invoiced or uninvoiced in bulk. 🌐 [help: Invoicing](https://clockify.me/help/projects/invoicing)
- In research.md: Matrix, axes 3 and 4; Three common patterns, item 3.

**O18. Payment status is kept by hand in two of the five tools.**
- Toggl: paid or unpaid is marked by hand. Clockify: payments are recorded by hand. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing)
- Productive: payments are recorded by hand. 🌐 [payments](https://help.productive.io/en/articles/2179635-recording-invoice-payments)
- In research.md: Matrix, axis 4; Three differences, item 2; Benchmark, C6; Conclusions, H4.

## 6. Why they contact support

**research.md has nothing about this.**
- research.md cites help centres only as sources of product facts: Toggl docs, Clockify help, Stripe docs.
- The Harvest and Bonsai help centres returned a Cloudflare 403. 📷 [harvest-app-login](../screens/04-harvest-app-login.png)
- What people ask support about: [?]

---

## What we DON'T know about people

Research gave no data on any of these. They need to come from interviews, reviews, support data or your own account.

**Who they are**
- Profession split (designers, developers, writers, consultants): [?]
- Age: [?] (the brief says 22–50, research doesn't confirm it)
- Countries and first markets: [?]
- Share of solo freelancers versus teams: [?]
- Team size: [?]
- How many clients they work with at once: [?]
- What they do on mobile: [?]

**Who pays**
- Who in a team decides to buy a tool: [?]
- How much they pay today for their tools: [?]
- Willingness to pay, and for what: [?]
- Who their clients are (companies or individuals, which countries): [?]
- How their clients prefer to pay (card, bank transfer, PayPal): [?]
- Languages and currencies their invoices need: [?]
- How often clients pay part of an invoice: [?]

**What they do today**
- Which tools they use now, and how many: [?]
- How often they send invoices (weekly, monthly, per project): [?]
- How long it takes from tracked time to a sent invoice: [?] (the baseline for the < 2 minutes metric)
- How long it takes them to answer "how many hours?" and "what's unpaid?": [?] (the baseline for H1)
- Whether they use approvals in a team: [?]
- Where and how they store contracts and other documents: [?]

**What drives them**
- Whether "control" and "less admin" really come first for them: [?]
- Why they choose a tool: [?]
- Why they switch tools or leave: [?]
- Whether free invoicing would make them switch (H3): [?]

**What they fear**
- Whether they fear late payment, going over budget or wrong numbers, and which most: [?]
- How often clients pay late, and how much money is overdue: [?]
- How team members relate to tracking their time and to approvals: [?]

**Where they make mistakes**
- Which mistakes they actually make (billing twice, wrong rate, wrong currency, a forgotten entry), and how often: [?]
- How often a payment status kept by hand turns out wrong: [?]

**Why they contact support**
- Why they contact competitors' support: [?]
- Reviews from users of Harvest, Bonsai, Toggl, Clockify or Stripe: [?] (research.md has none)
- Data from your own account: [?] (`research/screens/own/` doesn't exist)
