# 06 · UX patterns for the key task

**Inputs:** CLAUDE.md (brief), [04-matrix.md](./04-matrix.md), [05-benchmark.md](./05-benchmark.md).

## The key task in one sentence

> A freelancer or team lead turns hours tracked on a client's project into an accurate invoice, sends it and knows when it's paid, in minutes, without hunting for hours or retyping them.

---

## Five fundamentally different patterns

The patterns differ in **who starts the invoice** (the person, the system or a rule) and **where the time comes from** (timer, document, activity). They are not variations of one screen.

### 1. Track now, assemble later ("pull at period end")

- **How it works:**
  - During the period you only track time (timer or timesheet).
  - At the end of the period you go to Invoices → New → choose client, period and which billable items to include.
  - The system pulls the unbilled entries into a draft, and you review and send it.
- **Where it's used:** Harvest, Toggl Track ("From client work"), Clockify ("Import time and expenses"), FreshBooks. [04-matrix](./04-matrix.md)
- **When it fits:**
  - A regular billing rhythm (monthly, bi-weekly).
  - Few clients.
  - A user who already thinks in "billing day".
- **When it breaks:**
  - Many clients on different cycles.
  - The user has to remember to bill, so unbilled hours pile up unnoticed.
  - It takes 6–8 steps every time.
  - Control ("what haven't I billed?") lives in a separate report, not where the user is working.

### 2. Running "ready to bill" ledger (push, continuous)

- **How it works:**
  - Every billable entry immediately adds to a running "ready to bill" balance per client and project (hours × rate, budget left).
  - The balance is visible on the dashboard and in client and project cards, with "Create invoice" next to it.
  - One click produces a draft with the client, period and entries already filled in.
  - Invoiced entries leave the ledger and are locked.
- **Where it's used:**
  - Productive.io: "ready to bill vs invoiced" on every budget, invoice straight from the budget.
  - Toggl: the "Uninvoiced work" tab with "Create invoice" per client.
  - [05-benchmark](./05-benchmark.md)
- **When it fits:**
  - Many clients at once.
  - Irregular billing.
  - The user wants to see what they've earned but not billed at any moment.
- **When it breaks:**
  - Rates aren't set, so the balance shows hours without money and the button produces an empty draft.
  - Fixed-price projects, where hours don't equal money (it needs a "budget % / milestone" mode).
  - Teams that need approval before billing: the ledger has to separate "approved" from "pending".

### 3. Automatic billing cycles (rule-driven)

- **How it works:**
  - The user sets a rule once per client, for example "every 1st of the month", "every Friday" or "when budget reaches 50%".
  - The system creates the invoice from that period's time itself, as a draft for review or sent automatically.
  - The person only handles exceptions.
- **Where it's used:**
  - Upwork hourly contracts: weekly automatic billing from the Work Diary.
  - Productive: "Automating invoice creation triggered by budget status".
  - Stripe Billing: subscriptions and usage-based billing.
  - Recurring invoices in Harvest and Bonsai.
- **When it fits:**
  - Retainers and long contracts with a stable cadence.
  - Clean data (rates set, no approval needed).
  - Clients who are used to receiving invoices on a schedule.
- **When it breaks:**
  - Ad-hoc projects and the first invoice for a new client.
  - Errors in time data go straight out to the client.
  - The user loses the sense of control ("what did it send?").
  - It needs a lot of setup up front, which doesn't suit a beginner.

### 4. Invoice-first document (start from the invoice)

- **How it works:**
  - The user opens a blank invoice like a document and adds line items: service, quantity (hours) and rate.
  - The hours are typed in by hand or, optionally, picked from a list of entries.
  - Tracking time is a separate, optional activity.
- **Where it's used:**
  - Stripe Invoicing (quantity × price, no time tracking).
  - Wave and QuickBooks invoices.
  - Invoice generators.
  - The "Sheets + Docs template" status quo. [03-competitors](./03-competitors.md)
- **When it fits:**
  - Fixed-price work, one-off services, expenses.
  - Users who don't track time.
  - The invoice as a legal document comes first.
- **When it breaks:**
  - The link between the work and the bill is lost: hours are retyped, with errors and forgotten entries.
  - There's no answer to "how many hours did we spend on this?" and no protection against billing twice.
  - It's the exact workflow our brief aims to replace.

### 5. Reconstruct time afterwards (passive capture → review → bill)

- **How it works:**
  - There's no timer. Time is captured passively from calendar events, app and document activity, commits or meetings.
  - At the end of the day or week the user reviews suggested blocks, assigns them to projects and marks them billable.
  - Confirmed time then goes into an invoice through pattern 1 or 2.
- **Where it's used:**
  - Timing (macOS automatic tracking).
  - The Clockify Auto tracker.
  - Calendar integrations in Toggl.
  - Memtime, Rize.
- **When it fits:**
  - People who forget to start the timer.
  - Work spread across many short tasks.
  - Consultants whose day is driven by meetings.
- **When it breaks:**
  - It needs a desktop agent or integrations (calendar, OS-level access).
  - Privacy concerns, especially for teams ("the employer sees all my activity").
  - Reviewing suggestions becomes its own chore.
  - A pure web product can't see activity outside the browser.

---

## Choice for our context (CLAUDE.md)

### Best fit: **2. Running "ready to bill" ledger**

1. **It closes the market's weakest spot, control.**
   - The brief names control as what matters most, and the benchmark ([05](./05-benchmark.md)) showed nobody keeps unbilled work on the first screen.
   - The ledger answers "what haven't I billed?" and "how many hours did we spend?" all the time, not on billing day.
2. **It's the shortest path for our key task.**
   - The goal is "minutes, not hours" with < 2 minutes from tracked time to a sent invoice.
   - "Create invoice" next to the balance produces a draft that's already filled in. That's 2–3 actions instead of the 6–8 in pattern 1 ([04](./04-matrix.md)).
   - CLAUDE.md §7 already asks for this: "Create invoice" available from the project, the client and the dashboard.
3. **It fits the audience: many clients, solo and teams.**
   - Some users work with many clients at once on different cycles. A per-client balance scales better than a single "billing day".
   - For teams, the brief's optional approval (off by default) fits in as an "approved / pending" split of the same ledger.
   - Rates cascading member → project → client (brief §4) give money in the balance from the very first entry.

**Conditions it needs:**
- Rates are requested during onboarding, so the balance shows money and not just hours.
- Fixed-price projects show "budget % / amount left" instead of "hours × rate".
- Invoiced entries are locked so they can't be billed twice.

### Second, under a condition: **3. Automatic billing cycles**

**Condition:** the client has a stable cadence (retainer, monthly contract) and the data is clean: rates are set and approval is off or already done.

For those clients, the rule "on the 1st, prepare a draft from the ledger" removes even the one click. It builds **on top of** pattern 2 and doesn't replace it.
- In v1 it can only ever be a **draft plus a notification**, never sent automatically. Automatic sending would undermine the user's control.
- Recurring invoices are on the brief's "Later" list, so this is a step after the MVP.

### Doesn't fit: **4. Invoice-first document**

- It breaks the key task at its root. The brief's chain is "track time → invoice", and this pattern reverses it, so hours are retyped by hand.
- It brings back all three questions from the brief: "how many hours did we spend?", "what did I bill?" and the errors of forgotten hours.
- It's essentially the status quo (Sheets + a Docs template) that the product replaces, and what Stripe and Wave do better without time tracking.
- An invoice editor is still needed, but as a **step to review the draft** that the ledger created, not as the entry point.

*Note on 5 (reconstruction):* it doesn't replace the main flow, but it's a useful later add-on for "forgot to start the timer" (see Timing in [03](./03-competitors.md)). For a web-first MVP without integrations it can't be built in full, because it needs a desktop agent or calendar integrations.
