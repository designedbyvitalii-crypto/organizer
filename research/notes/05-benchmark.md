# 05 · Benchmark: Control

**Input:** the matrix from [04-matrix.md](./04-matrix.md).
**What matters most to the audience (CLAUDE.md):** **control** and less admin.
**Collected:** 2026-12-21, from public pages, help centres and reviews. Sources are in brackets.

## The dimension: **Control: are unbilled, unpaid and budget visible right away?**

This is axis 3 of the matrix, and the market's weakest. In none of the five products is control on the first screen: Toggl and Clockify open on the timer, Stripe on general analytics, and Harvest and Bonsai only *claim* a dashboard.

**What exactly the person can't see:** right after login, the freelancer can't see on one screen how many hours they've worked but not yet billed, how much billed money is still unpaid or overdue, and which project is about to blow its budget. To find out, they have to go through separate tabs, reports and filters.

---

## 1. Criteria (scale 1–5)

| # | Criterion | 1 = | 5 = |
|---|---|---|---|
| C1 | **Glanceability:** the key answers are on the first screen with no clicks | You have to go to separate reports or tabs | All the key numbers are on the first screen, readable in about 5 seconds |
| C2 | **Unbilled work:** money or hours earned but not yet billed are visible | There's no such concept | "Ready to bill" amount per client/project, always up to date |
| C3 | **Unpaid and overdue:** who owes what, how much, and how late | Just a list of invoices | Totals + aging (how overdue) + by client, with filters |
| C4 | **Early warning:** a signal *before* the problem (budget, due date) | Only after the fact | Thresholds and forecasts ("budget runs out on…", "due in 3 days") |
| C5 | **Signal → action:** from the number to the fix | The action is somewhere else in the app | One click from the signal: "Create invoice", "Send reminder" |
| C6 | **Trust in the number:** status comes from real events, and you can drill down to the source | Statuses are set by hand, no drill-down | Status changes itself (payment matched, time locked), and every number opens to the entries behind it |
| C7 | **Proactive push:** the product tells you or the client without you opening it | Nothing | Automatic reminders to the client + alerts or digests to the owner |
| C8 | **Effort to keep the picture true** (the inverse of admin) | It requires a daily manual ritual | Stays correct with no upkeep |

C8 is included because the brief puts control **and less admin** together. Control that requires a lot of manual work doesn't fit.

---

## 2. Benchmarks: the best at control in their niche

| Product | Niche | Why it's here |
|---|---|---|
| **Productive.io** | Agency management | Budget burn and "ready to bill" on every budget, with an invoice straight from the budget |
| **Xero** | SMB accounting | The dashboard shows "who owes you" + a cash flow forecast, and paid status comes from the bank |
| **Stripe Invoicing / Billing** | Payments | The reference for receivables: aging buckets, badges, automatic matching of payments |
| **Mercury** | Business banking | "Who owes you what" at a glance, a reminder schedule, auto-matching incoming payments to invoices |
| **YNAB** | Personal budgeting | The reference for a glanceable state: one number at the top + red/yellow/green on every category |

### Material

**Productive.io**
- Budgets track every hour and cost "as work happens". There's a warning "before you go over" and a "heads-up when a budget is running low". A cap can stop time logging at the limit. [[productive.io/budgeting](https://productive.io/budgeting/) · [help: time warnings](https://help.productive.io/en/articles/6068107-setting-up-automated-time-warnings-for-budgets) · [help: overrun limitations](https://help.productive.io/en/articles/12570473-budget-overrun-limitations-disable-time-tracking-at-the-service-limit)]
- "See what's ready to bill and what's already invoiced on every budget". "Invoice Straight From the Budget": by work done, a fixed amount or a percentage. Invoices can be created automatically, triggered by budget status. [[productive.io/billing](https://productive.io/billing/) · [help: automate by budget status](https://help.productive.io/en/articles/18523502-automating-invoice-creation-triggered-by-budget-status)]
- Forecasts "when a budget could run out of money". Answers are "linked to the report behind each number". [[productive.io/forecasting](https://productive.io/forecasting/)]
- Pulse reports go to Slack. Payments are recorded on the invoice, and there are payment reminders. [[help: Pulse to Slack](https://help.productive.io/en/articles/6065837-sending-pulse-reports-to-slack) · [help: recording payments](https://help.productive.io/en/articles/2179635-recording-invoice-payments) · [help: reminders](https://help.productive.io/en/articles/7907557-invoice-payment-reminders-overview)]
- **Not verified:** what default dashboards contain, and invoice status names (only article titles were read).

**Xero**
- The dashboard "displays your latest figures, including any outstanding invoices and short-term cash flow projections". The forecast runs 30/60/180 days ahead, depending on plan. The business health scorecard includes days sales outstanding. [[xero.com: accounts receivable](https://www.xero.com/us/accounting-software/accounts-receivable/) · [xero.com: dashboard](https://www.xero.com/us/accounting-software/dashboard/)]
- "See all outstanding invoices at a glance", and a per-customer view of who paid and what's outstanding. Reminders go before or after the due date, and Xero "stops sending reminders once payment arrives". There's a push notification when a customer pays. [[xero.com: send invoices](https://www.xero.com/us/accounting-software/send-invoices/)]
- Bank reconciliation: "JAX automatically reconciles matches where it's confident… You keep the final say". [[xero.com](https://www.xero.com/us/accounting-software/)]
- Projects: budget vs actual, "what needs to be invoiced", Create Invoice from the project. **Established plan only.** [[xero.com: track projects](https://www.xero.com/us/accounting-software/track-projects/)]
- **Not verified:** dashboard tiles and aging (the Xero Central help pages returned empty).

**Stripe Invoicing / Billing**
- AR aging buckets: not yet due, 1–30, 31–60, 61–90, 91–120 and 120+ days, in Billing overview → Collections. You can drill down by customer, invoice or bucket. [[docs: AR aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging)]
- The Invoices list has tabs and filter chips, and "Past due" / "Retrying" badges. Statuses: draft, open, paid, void, uncollectible. Payment moves an invoice to paid automatically. [[docs: manage invoices](https://docs.stripe.com/invoicing/dashboard/manage-invoices) · [docs: overview](https://docs.stripe.com/invoicing/overview)]
- Reminders before, on or after the due date. [[docs: automatic collection](https://docs.stripe.com/invoicing/automatic-collection)]
- Each customer gets a virtual bank account, and bank transfers are matched automatically by memo, then by amount. [[docs: bank transfer](https://docs.stripe.com/invoicing/bank-transfer)]
- On an invoice: Send invoice (resend), Charge customer, and Change status (paid/void/uncollectible). [[docs: send email](https://docs.stripe.com/invoicing/send-email) · [docs: overview](https://docs.stripe.com/invoicing/overview)]
- **Not found:** an email to the owner about overdue invoices (webhooks only). Home is general analytics. [[docs: Dashboard basics](https://docs.stripe.com/dashboard/basics)]

**Mercury**
- "A clear view of all available funds and money in and out, in one snapshot". [[mercury.com](https://mercury.com/)]
- "With a quick snapshot, you can view who owes you what, filter by status, and take action from there". There's a one-click reminder, and "incoming payments are matched to the right invoices automatically". Payments received outside Mercury are marked paid by hand. [[mercury.com/invoicing](https://mercury.com/invoicing)]
- Filters: due date, status, customer, number, amount. Customer profiles show the latest payment. [[April 2025 updates](https://mercury.com/blog/inside-mercury/april-2025-product-updates)]
- Automatic client reminders 7 days and 1 day before, and 1 day and 7 days after the due date, "as long as the invoice is still active and unpaid" (Feb 2026). [[mercury.com/releases: Invoicing](https://mercury.com/releases?category=Invoicing)]
- **Not verified:** what the dashboard looks like, aging, and alerts to the owner (the support articles returned 403).

**YNAB**
- **Colours in the plan:** red = cash overspending, "immediate action". Yellow = underfunded (the target or upcoming payment isn't covered by its due date). Green = funded. The "Overspent" focused-view button is itself coloured red or yellow. [[support: Colors and Icons](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md) · [support: Underfunded](https://support.ynab.com/en_us/underfunded-a-guide-BJwPhQO09) · [support: Focused Views](https://support.ynab.com/en_us/focused-views-a-guide-BksnNYqLh.md)]
- Ready to Assign is the one number at the top (money that hasn't been given a job yet). Targets calculate how much is needed by a date, and progress bars are colour-coded. [[support: Basics](https://support.ynab.com/en_us/getting-started-ynab-basics-and-key-terms-BJCaIHaTZe.md) · [ynab.com: goal tracking](https://www.ynab.com/features/goal-tracking) · [support: Progress Bars](https://support.ynab.com/en_us/progress-bars-a-guide-SkDEhot09.md)]
- Overspending is fixed by moving money between categories. [[support: Overspending](https://support.ynab.com/en_us/overspending-in-ynab-a-guide-ryWoxEyi.md)]
- **The main criticism:** manual work. Categorizing every transaction and assigning money every month is "time-consuming to maintain". [[FinanceBuzz](https://financebuzz.com/ynab-review) · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/) · [Capterra reviews](https://www.capterra.com/p/234230/You-Need-A-Budget/reviews)]

---

## 3. Scores

Scores are based on public material. "~" means the cell is **partly unverified** because the help page or the app was unavailable. For YNAB, "(analog)" means the criterion is scored on its equivalent: Ready to Assign stands in for "unbilled", and overspent/underfunded stand in for "overdue".

| Criterion | Productive.io | Xero | Stripe | Mercury | YNAB |
|---|---|---|---|---|---|
| C1 Glanceability | 3~ (budget health per client is promised; default dashboards not verified) [[home](https://productive.io/)] | 4 (outstanding invoices + cash flow forecast on the dashboard) [[AR](https://www.xero.com/us/accounting-software/accounts-receivable/)] | 2 (Home is general analytics; aging is in Billing overview → Collections) [[basics](https://docs.stripe.com/dashboard/basics) · [aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging)] | 3~ ("one snapshot" of money and who owes; the screen itself not verified) [[home](https://mercury.com/) · [invoicing](https://mercury.com/invoicing)] | **5** (Ready to Assign at the top + colour on every category) [[colors](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md)] |
| C2 Unbilled work | **5** ("ready to bill vs invoiced" on every budget) [[billing](https://productive.io/billing/)] | 3 ("what needs to be invoiced" in Projects, Established plan only) [[projects](https://www.xero.com/us/accounting-software/track-projects/)] | 1 (no time or unbilled work) | 1 (no time or unbilled work) | 4 (analog: Ready to Assign, money "without a job") [[basics](https://support.ynab.com/en_us/getting-started-ynab-basics-and-key-terms-BJCaIHaTZe.md)] |
| C3 Unpaid and overdue | 3~ (overdue via reports and AI; statuses not verified) [[billing](https://productive.io/billing/)] | 4 (outstanding at a glance, per client, DSO; aging not found) [[invoices](https://www.xero.com/us/accounting-software/send-invoices/) · [dashboard](https://www.xero.com/us/accounting-software/dashboard/)] | **5** (6 aging buckets, drill-down by client/bucket, Past due badges) [[aging](https://docs.stripe.com/revenue-recognition/reports/accounts-receivable-aging) · [manage](https://docs.stripe.com/invoicing/dashboard/manage-invoices)] | 4 ("who owes you what", filters by status, due date and customer) [[invoicing](https://mercury.com/invoicing) · [Apr 2025](https://mercury.com/blog/inside-mercury/april-2025-product-updates)] | 5 (analog: red = overspent, yellow = underfunded) [[colors](https://support.ynab.com/en_us/colors-and-icons-in-your-plan-HJQv_XHko.md)] |
| C4 Early warning | **5** (warning before going over, "running low", run-out forecast, time-logging cap) [[budgeting](https://productive.io/budgeting/) · [forecasting](https://productive.io/forecasting/)] | 4 (30–180 day cash forecast, budget vs actual, reminders before the due date) [[dashboard](https://www.xero.com/us/accounting-software/dashboard/) · [projects](https://www.xero.com/us/accounting-software/track-projects/)] | 4 (reminders before, on and after the due date, Smart Retries) [[collection](https://docs.stripe.com/invoicing/automatic-collection)] | 3 (schedule −7/−1/+1/+7 days for the client; nothing found for the owner) [[releases](https://mercury.com/releases?category=Invoicing)] | 4 (yellow underfunded *before* the due date; targets calculate what's needed) [[underfunded](https://support.ynab.com/en_us/underfunded-a-guide-BJwPhQO09)] |
| C5 Signal → action | **5** (invoice straight from the budget; automatic by budget status) [[budgeting](https://productive.io/budgeting/) · [help](https://help.productive.io/en/articles/18523502-automating-invoice-creation-triggered-by-budget-status)] | 3 (Create Invoice from a project; a reminder button on the dashboard not found) [[projects](https://www.xero.com/us/accounting-software/track-projects/)] | 4 (Send invoice / Charge customer / Change status on the invoice) [[send](https://docs.stripe.com/invoicing/send-email)] | 4 (one-click reminder, mark paid, payment link) [[invoicing](https://mercury.com/invoicing)] | 4 (Overspent focused view → move money) [[overspending](https://support.ynab.com/en_us/overspending-in-ynab-a-guide-ryWoxEyi.md)] |
| C6 Trust in the number | 4 (every number linked to its report; time entries in the budget; payments recorded by hand) [[forecasting](https://productive.io/forecasting/) · [payments](https://help.productive.io/en/articles/2179635-recording-invoice-payments)] | **5** (bank feed + auto-reconciliation, push "customer paid") [[xero](https://www.xero.com/us/accounting-software/) · [invoices](https://www.xero.com/us/accounting-software/send-invoices/)] | **5** (paid automatically, bank transfers matched by memo or amount) [[bank transfer](https://docs.stripe.com/invoicing/bank-transfer)] | **5** (incoming payments matched to invoices automatically) [[invoicing](https://mercury.com/invoicing)] | 4 (bank import + reconciliation, but categories are manual) [[features](https://www.ynab.com/features)] |
| C7 Proactive push | 4 (Pulse reports to Slack, time warnings, reminders to clients) [[pulse](https://help.productive.io/en/articles/6065837-sending-pulse-reports-to-slack)] | 4 (automatic reminders that stop on payment, push about payment) [[invoices](https://www.xero.com/us/accounting-software/send-invoices/)] | 3 (emails to the client; owner gets webhooks only) [[send](https://docs.stripe.com/invoicing/send-email)] | 3 (reminders and receipts to the client; nothing found for the owner) [[releases](https://mercury.com/releases?category=Invoicing)] | 2 (only target reminders) [[goal tracking](https://www.ynab.com/features/goal-tracking)] |
| C8 Effort to keep it true | 3 (requires setting up budgets, rate cards and services, an agency tool) [[pricing](https://productive.io/pricing/)] | 3 (reconciliation needs confirming: "you keep the final say") [[xero](https://www.xero.com/us/accounting-software/)] | **5** (everything happens through payment events) | **5** (bank-native, matching is automatic) | **1** (manual categorizing and monthly assigning is the main criticism) [[FinanceBuzz](https://financebuzz.com/ynab-review) · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/)] |
| **Total / 40** | **32** | **30** | **29** | **28** | **29** |

**Takeaway:** each one is strong in one part of control:
- Productive: **unbilled work and budgets → action**.
- Stripe and Mercury: **trust in "paid" and aging**.
- YNAB: **glanceability**.
- Xero: a balance across criteria.

Nobody combines "unbilled + unpaid + budget" on the first screen with no upkeep. That's the space for our MVP.

---

## Three mechanisms worth carrying into our MVP

1. **"Ready to bill" with a button next to it** (Productive "ready to bill vs invoiced" + "invoice straight from the budget", Toggl "Uninvoiced work").
   - On the dashboard and in the client and project cards: unbilled hours and amount, per client.
   - "Create invoice" right next to the number, with the client and period already filled in.
   - **This covers C2 and C5, and is the shortest path for our key task.**
2. **One colour language for "what needs attention"** (YNAB red/yellow/green + "Overspent" focused view, Stripe "Past due" badges).
   - Invoices: overdue = red, due within 3 days = yellow.
   - Budgets: 80% = yellow, 100% = red. The 80%/100% thresholds are already in the brief.
   - One "Needs attention" filter or counter on the first screen.
   - **This covers C1 and C4: problems are visible before they become problems.** Colour always comes with a text label (the accessibility rule in CLAUDE.md §7).
3. **A reminder schedule that stops itself, plus aging** (Mercury −7/−1/+1/+7 days, Xero "stops once payment arrives", Stripe aging buckets).
   - The schedule is turned on when the invoice is sent.
   - "Paid" comes from the payment (Stripe hosted page) and stops the reminders.
   - Unpaid money is grouped as "not yet due / 1–30 / 31–60 / 60+".
   - **This covers C3, C6 and C7, and removes manual chasing.** In the prototype the events are simulated with mock data.

## One mechanism that won't work: YNAB's manual "give every dollar a job" ritual

The literal analogue for us would be making the freelancer regularly distribute every hour by hand to a budget or invoice, confirm categories and "close out" the period. YNAB has the best glanceability because the user keeps the picture correct by hand: categorizing every transaction and assigning money every month. That manual work is exactly the main criticism in reviews ("time-consuming to maintain", "forces you to categorize every single transaction"), and YNAB scores 1 on C8.

Our brief promises **control and less admin** and "minutes, not hours". So control has to come from data that's already there: time entries, invoice statuses and payment events. It can't rely on a ritual the user has to keep up. We take YNAB's **way of showing it** (one number + colours) and leave out **its upkeep model**.
