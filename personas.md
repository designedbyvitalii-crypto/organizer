# Personas

**Registry of personas** (CLAUDE.md §11 "Names"). Persona names are taken from here.
**Built from:** the observations O1–O18 in [research/notes/people.md](research/notes/people.md). Their sources are in [research/research.md](research/research.md). **Date:** 2026-12-26.

## Before you read

- **People are divided by behavior: who does which part of the chain "time → invoice → sent → paid".** They are not divided by age or profession.
- **None of these personas is confirmed by data from people.**
  - The research has no interviews, no support data and no reviews of the competitors in the matrix.
  - Each block says what the sources show. Where there's no data, it says [?] and the block is written as a hypothesis ("H:").
- **There are no quotes.** The research has no verbatim quotes from reviews or forums. The YNAB reviews are only retold in research.md, and they are about personal budgeting, not about our audience.
- **What matters most to the audience** (from the brief, CLAUDE.md §2): **control** ("I can see everything") and **less admin**. The trust triggers below are measured against these two.

**Source marks:** 🌐 competitor page · 📷 screenshot · 🗣 review · 📄 brief (an assumption) · O# observation in people.md.

| Persona | Status | Behavior |
|---|---|---|
| **Solo biller** | **PRIMARY** | Does the whole chain alone: tracks their own time, invoices, chases payment |
| **Team biller** | secondary | Bills the time of other people: approves, watches budgets, invoices |
| **Time tracker** | secondary | Only tracks their own time in someone else's workspace; doesn't bill |

---

## 1. Solo biller (PRIMARY)

**Context**
- Works alone and does every step of the chain: timer → invoice → sending → "paid". Tools with 1 seat exist for this: Harvest Free is 1 seat and 2 projects. 🌐 [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing) · O2
- Comes from a time tracker on a free or cheap plan:
  - Toggl invoicing is on every plan, including Free. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl)
  - Clockify invoicing needs Standard or higher. 🌐 [Clockify help](https://clockify.me/help/projects/invoicing)
  - Bonsai Basic at $9 has time tracking only. 🌐 [pricing](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](research/screens/04-bonsai-pricing.png) · O6
- How many clients they have, their profession and country: [?]

**Jobs**
- Turn tracked hours into an invoice. Competitors sell exactly this: "turn tracked hours into paid invoices". 📷 [harvest-home](research/screens/04-harvest-home.png) · O1
- Get paid faster: Stripe sells "Get paid faster with Stripe Invoicing". 📷 [stripe-invoicing](research/screens/04-stripe-invoicing.png) · O10
- Know what's unbilled and what's unpaid. H: this follows from the brief's questions ("What did I bill and what's still unpaid?"). 📄 CLAUDE.md §1. From people: [?]

**Pains** (methods and channels from research.md)
- **Many steps from time to an invoice:** about 8 in Toggl, 6 in Clockify, and 6 required in Stripe, where hours are entered by hand as quantity × price. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing) · [Stripe docs](https://docs.stripe.com/invoicing/dashboard) · 📷 [stripe-docs-create-invoice](research/screens/04-stripe-docs-create-invoice.png)
- **Sending and "paid" by hand:** Toggl only gives a PDF that you send yourself, and paid is marked by hand. In Clockify, payments are recorded by hand. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · [Clockify help](https://clockify.me/help/projects/invoicing) · O7, O18
- **Invoicing behind a paywall:** Bonsai from Essentials at $19/user/mo, Clockify from Standard. 🌐 [Bonsai pricing](https://www.hellobonsai.com/pricing) · [Clockify help](https://clockify.me/help/projects/invoicing) · O6
- **Unbilled and unpaid aren't on the first screen:** Toggl's Timer shows only time, and unbilled work sits in a separate tab. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl)
- H: which of these bothers them **most**: [?]. There's no data from people.

**Trust triggers** (control and less admin)
- *Reassures* (H, based on what competitors offer; whether it works on people: [?]):
  - "Paid" comes from the payment itself, not from a manual mark. 🌐 [Stripe: bank transfer](https://docs.stripe.com/invoicing/bank-transfer)
  - Reminders stop by themselves once payment arrives. 🌐 [Xero](https://www.xero.com/us/accounting-software/send-invoices/) · O13
  - Invoiced time is locked, so it can't be billed twice. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · O17
- *Makes them wary:*
  - Manual upkeep. This is the main criticism of YNAB in reviews (not our audience). 🗣 [FinanceBuzz](https://financebuzz.com/ynab-review) · 🗣 [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/) · O11
  - H: a status kept by hand that can be wrong (O18). Whether this makes people wary: [?]

**Quote:** [?] (the research has no reviews from this audience)

---

## 2. Team biller (secondary)

**Context**
- Leads a team or agency and bills the time of other people. Competitors are made for this: Bonsai is "for service businesses", Clockify is "for teams", and pricing is per user. 📷 [bonsai-home](research/screens/04-bonsai-home.png) · 📷 [clockify-home](research/screens/04-clockify-home.png) · 🌐 [Bonsai pricing](https://www.hellobonsai.com/pricing) · O2
- Team size and who decides to buy the tool: [?]

**Jobs**
- Approve the team's time before billing: Toggl warns about "unapproved timesheets" before drafting. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · O3
- Keep projects within budget: budget alerts in Harvest and Bonsai, and "running low" with a forecast in Productive. 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/time-tracking) · [Productive](https://productive.io/budgeting/) · O14
- Bill clients in their own language and currency: Stripe has 41 invoice locales, and Clockify invoice labels can be translated. 🌐 [Stripe](https://docs.stripe.com/invoicing/customize) · [Clockify](https://clockify.me/help/projects/invoicing) · O5

**Pains** (methods and channels from research.md)
- **Pre-invoice mistakes:** Toggl checks for missing rates and currency mismatch, so these mistakes happen often enough to check for. How often: [?] 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl) · O16
- **Marking billed time by hand:** Clockify has an "Invoiced" tag and bulk mark invoiced / uninvoiced. 🌐 [Clockify help](https://clockify.me/help/projects/invoicing) · O17
- **Control lives in different places:** a separate tab (Toggl), a tag in reports (Clockify), and a dashboard that's only claimed (Harvest, Bonsai), which is data not confirmed in the app. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/invoicing)
- **Money budgets cost more:** Clockify money budgets need Pro. 🌐 [Clockify pricing](https://clockify.me/pricing)
- H: which bothers them most: [?]

**Trust triggers** (control and less admin)
- *Reassures* (H):
  - Warnings come **before** the problem (budget, overdue). 🌐 [Productive forecasting](https://productive.io/forecasting/) · [Stripe reminders](https://docs.stripe.com/invoicing/automatic-collection)
  - Every number links to its report. 🌐 [Productive](https://productive.io/forecasting/)
  - You keep the final say: "you keep the final say" (Xero). 🌐 [Xero](https://www.xero.com/us/accounting-software/) · O15
- *Makes them wary* (H): a tool that needs a lot of setup. Productive needs budgets, rate cards and services to be set up (C8 = 3). 🌐 [Productive pricing](https://productive.io/pricing/). From people: [?]

**Quote:** [?]

---

## 3. Time tracker (secondary)

**Context**
- A team member who tracks their own time in someone else's workspace and doesn't bill. Toggl's Timer page shows only your own time. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](research/screens/04-toggl-help-timer.png) · O3
- Their timesheets may need approval. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl)
- Who they are, and how many such people are in a team: [?]

**Jobs**
- Start the timer quickly, or enter time later: timer bar (description, project, tags, billable), Calendar / List / Timesheet views. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · Clockify mock "What are you working on?" + START. 📷 [clockify-home](research/screens/04-clockify-home.png)
- Track from the phone: Toggl, Clockify and Harvest have iOS apps. 🌐 [Toggl](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [Clockify](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926) · [Harvest](https://apps.apple.com/us/app/harvest-time-tracker/id355395846) · O4. What they do there: [?]

**Pains**
- [?] The research has no data on what bothers this person.
- H: unapproved timesheets hold up the invoice (Toggl warns about this), so the member gets asked to fix time after the fact. 🌐 [Toggl docs](https://docs.toggl.com/invoicing-in-toggl). From people: [?]

**Trust triggers** (control and less admin)
- [?] There's no data.
- H: "less admin" for them means quick entry without extra fields. Control means seeing only their own time and not seeing rates or invoices without access (📄 CLAUDE.md §4 Team). How team members feel about tracking and approvals: [?] (see people.md)

**Quote:** [?]

---

## Why Solo biller is the primary persona

1. **They do the whole key task alone.**
   - The key task is "track time → invoice → send → paid" (CLAUDE.md §1). Only the Solo biller goes through every step.
   - The Team biller has the same chain plus approvals. The Time tracker does only the first step.
   - If the flow works for the Solo biller, it's the core for the other two.
2. **Their pains are the ones the research confirms best.**
   - The step counts (O7), sending and "paid" by hand (O18) and the invoicing paywall (O6) come from public Toggl, Clockify, Stripe and Bonsai pages.
   - Our hypotheses H2, H3 and H4 in research.md are about exactly these pains.
3. **The brief's metrics are about them.** "< 2 minutes from tracked time to a sent invoice" and "the first invoice in week one" (CLAUDE.md §3) describe one person doing it alone, not a team that's onboarding.
4. **They're first in the brief's audience:** "Freelancers and solo specialists" (CLAUDE.md §2).

**What this choice doesn't rest on:** we don't know if Solo billers are the majority of users. The share of solo freelancers versus teams is [?] (people.md). Check this choice in interviews before the design is final.
