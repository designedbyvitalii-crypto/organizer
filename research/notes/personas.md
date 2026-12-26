# Personas

**Registry of personas** (CLAUDE.md §11 "Names"). Persona names are taken from here.
**Built from:**
- the observations O1–O18 in [people.md](people.md), whose sources are in [research/research.md](../research.md);
- the follow-up research with App Store reviews and Clockify forum threads, in [research.md §5](../research.md#5-follow-up-research-after-personas) (**FR** below).

**Date:** 2026-12-26 (updated after FR).

## Before you read

- **People are divided by behavior: who does which part of the chain "time → invoice → sent → paid".** They are not divided by age or profession.
- **The personas are partly confirmed by people's own words** (FR: App Store reviews of Toggl, Clockify, Harvest and Stripe, plus the Clockify forum).
  - Reviews lean towards unhappy users and don't tell us the share of each segment. **Who** the authors are (solo or team) is mostly unknown.
  - Where there's still no data, the file says [?] and the block is written as a hypothesis ("H:").
- **Quotes are verbatim, from FR.** Reviewer names are left out.
- **What matters most to the audience** (from the brief, CLAUDE.md §2): **control** ("I can see everything") and **less admin**. The trust triggers below are measured against these two.

**Source marks:** 🌐 competitor page · 📷 screenshot · 🗣 review or forum post (FR) · 📄 brief (an assumption) · O# observation in people.md.

| Persona | Status | Behavior |
|---|---|---|
| **Solo biller** | **PRIMARY** | Does the whole chain alone: tracks their own time, invoices, chases payment |
| **Team biller** | secondary | Bills the time of other people: approves, watches budgets, invoices |
| **Time tracker** | secondary | Only tracks their own time in someone else's workspace; doesn't bill |

### What changed after the follow-up research

| Was | Now | Why |
|---|---|---|
| Solo biller "comes from a time tracker on a free or cheap plan" (invented) | Some stay on a free tracker and make invoices in another tool instead of upgrading | 🗣 Clockify review and forum (FR, step 4) |
| Main pain: "many steps from time to invoice" | **Refuted as the main pain.** The step counts are still facts, but users praise invoice creation in Harvest and Toggl. The step with the most complaints is **capturing time** (lost entries, forgotten timer) | 🗣 FR, steps 1 and 4 |
| Sending and "paid" by hand were facts about products, and that they're a pain was [?] | **Confirmed as a pain** (Clockify forum: no payment from the invoice, reminders by hand, paid versus owed kept separately) | 🗣 FR, step 6 |
| Trust: "'paid' from the payment reassures" (H) | **Refined:** a payment processor's "paid" doesn't mean the money has arrived. Wary of held funds and slow payouts | 🗣 FR, step 6 (Stripe) |
| New: wary of a tool that can lose or change tracked time | Confirmed | 🗣 FR, steps 1 and 2 |
| Team biller: "mistakes happen often enough to check for" (invented) | The **fear** of billing wrong is confirmed. **How often** it happens is [?] | 🗣 FR, step 2 |
| Quotes: [?] | Real quotes for Solo biller and Team biller. Time tracker: [?] | FR |

---

## 1. Solo biller (PRIMARY)

**Context**
- Works alone and does every step of the chain: timer → invoice → sending → "paid". Tools with 1 seat exist for this: Harvest Free is 1 seat and 2 projects. 🌐 [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing) · O2
- **This persona exists: users describe themselves this way.** Titles: "Sole Proprietor Loves This App" (Clockify), "Great Tool for Solopreneurs" (Harvest). Forum: "I’m an independent contractor". 🗣 FR
- ✏️ **Changed.** Was "comes from a time tracker on a free or cheap plan", which was invented. **Now:** some of them keep time in a free tracker and make invoices in another tool instead of upgrading:
  - "manually create invoices in Wave with that Excel data" 🗣 Clockify App Store
  - "Instead of upgrading for the invoice feature I am opting to manually create Stripe Invoices based on my tracked time." 🗣 [Clockify forum](https://forum.clockify.me/t/feature-request-payments-integration-for-invoices-module/1941)
  - The plans themselves: Toggl has invoicing on every plan; Clockify from Standard; Bonsai Basic has time only. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Bonsai](https://www.hellobonsai.com/pricing) · 📷 [bonsai-pricing](../screens/04-bonsai-pricing.png)
  - How many solo billers do this: [?]
- How many clients they have, their profession and country: [?]

**Jobs**
- Turn tracked hours into an invoice. Confirmed in their own words: "I use this app to keep track of my hours for invoicing clients." 🗣 Toggl App Store (FR). Also "turn tracked hours into paid invoices". 📷 [harvest-home](../screens/04-harvest-home.png)
- Get paid. Confirmed: "want something simple and easy for my clients to initiate payments." 🗣 [Clockify forum](https://forum.clockify.me/t/recommended-for-payments/9373). Whether it matters that it's *faster*: [?]
- Know what's unbilled and what's earned. Confirmed: "Useless if I want to see how much I’m earning along with tracking my hours", and "so I know who to bill how much time." 🗣 Clockify App Store (FR)

**Pains** (methods and channels from research.md)
- ✏️ **New, the most frequent pain in FR: losing tracked time.**
  - Entries are deleted or lost, or the timer was forgotten. Toggl: "it deleted my history of an entire project." Harvest: "Harvest cut my tracked hours by 50%." Toggl: "suddenly realize I have forgotten to start timer". 🗣 FR, step 1
  - Whether the authors are solo billers or other personas: [?]
- **Sending and "paid" by hand.**
  - Facts: Toggl only gives a PDF, and "paid" is marked by hand. In Clockify, payments are recorded by hand. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing)
  - ✏️ **Confirmed as a pain:** "I wouldn’t have to use a separate app to keep track of how much I’ve charged the client" 🗣 [forum](https://forum.clockify.me/t/balance-tracker-for-how-much-client-has-paid-vs-owes/3357). "I’d prefer to set the schedule if at all possible, ideally customized to each client." 🗣 [forum](https://forum.clockify.me/t/past-due-invoice-reminder-emails/3565)
- **Invoicing and rates behind a paywall.**
  - Facts: Bonsai from Essentials at $19/user/mo, Clockify from Standard. 🌐 [Bonsai](https://www.hellobonsai.com/pricing) · [Clockify](https://clockify.me/help/projects/invoicing)
  - ✏️ **Confirmed as a pain:** "now I can’t set my billable rates." 🗣 Clockify App Store. "if you change client rates you need to upgrade." 🗣 Toggl App Store (FR)
- **Unbilled and earned aren't visible.**
  - Fact: Toggl's Timer shows only time, and unbilled work sits in a separate tab. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl)
  - ✏️ **Confirmed as a pain** (the Clockify quotes under Jobs above).
- ✏️ **Not confirmed as a pain: many steps from time to invoice.**
  - The facts remain: about 8 steps in Toggl, 6 in Clockify, 6 in Stripe. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Stripe](https://docs.stripe.com/invoicing/dashboard) · 📷 [stripe-docs-create-invoice](../screens/04-stripe-docs-create-invoice.png)
  - But users **praise** the ease: "When it comes time to invoice clients it’s a cinch" (Toggl), "Creating and sending invoices is also quick and easy." (Harvest) 🗣 FR, step 4
  - Whether the steps bother anyone: [?]
- **Which pain bothers them most:**
  - In the FR sample, the most frequent is losing time.
  - This is a frequency of complaints, not a measure of importance: [?]

**Trust triggers** (control and less admin)
- *Reassures:*
  - ✏️ **Refined.** The client can pay from the invoice, and "paid" is set without a manual mark. Users want this: the forum quotes above 🗣. But a processor's "paid" doesn't mean the money has arrived: "it takes absolutely forever for the money to be transferred in to your account!" and "they notify you for everything except when you get paid." 🗣 Stripe App Store (FR, step 6). So what reassures is seeing **when the money actually arrives**. H: the authors are any kind of merchant, not only freelancers.
  - Payment reminders by schedule, sent by themselves. A positive review: "Sends professional automated payment reminders, allows client to pay electronically." 🗣 Harvest App Store (FR). Also 🌐 [Xero](https://www.xero.com/us/accounting-software/send-invoices/)
  - Invoiced time is locked, so it can't be billed twice. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl). H: FR has no reviews about this, so [?]
- *Makes them wary:*
  - ✏️ **New, confirmed:** a tool that can lose or silently change tracked time. "deleted my work without alerting me" (title), and "You can just delete stuff at a single tap and never get it back" 🗣 Toggl App Store. "Lately some entries have gone missing!" 🗣 Harvest App Store (FR)
  - Manual upkeep. This is the main criticism of YNAB in reviews (not our audience). 🗣 [FinanceBuzz](https://financebuzz.com/ynab-review) · [CollegeInfoGeek](https://collegeinfogeek.com/ynab-review/). For our audience: [?]
  - A status kept by hand that can be wrong. Partly confirmed: a request to "add Paid/Unpaid in the Status dropdown for Filters in Reports" 🗣 [Clockify forum search](https://forum.clockify.me/search.json?q=invoice). Whether it makes people wary: [?]

**Quotes** 🗣 (FR):
- "time tracking and invoicing need to be ZERO friction." (Harvest App Store, 5★, 2025-09-23)
- "Instead of upgrading for the invoice feature I am opting to manually create Stripe Invoices based on my tracked time." ([Clockify forum](https://forum.clockify.me/t/feature-request-payments-integration-for-invoices-module/1941), 2023-03-27)
- "I wouldn’t have to use a separate app to keep track of how much I’ve charged the client" ([Clockify forum](https://forum.clockify.me/t/balance-tracker-for-how-much-client-has-paid-vs-owes/3357), 2023-11-22)

---

## 2. Team biller (secondary)

**Context**
- Leads a team or agency and bills the time of other people.
  - Competitors are made for this: Bonsai is "for service businesses", Clockify is "for teams", and pricing is per user. 📷 [bonsai-home](../screens/04-bonsai-home.png) · 📷 [clockify-home](../screens/04-clockify-home.png) · 🌐 [Bonsai pricing](https://www.hellobonsai.com/pricing) · O2
  - ✏️ **This persona exists, in users' own words:** "sometimes employees forget to submit their time sheet before they leave work" 🗣 Clockify App Store. "we have various bill rates based on project and resources" 🗣 [Clockify forum](https://forum.clockify.me/t/tracking-invoiced-amounts-for-a-project/3426) (FR)
- Team size and who decides to buy the tool: [?]

**Jobs**
- Collect and approve the team's time before billing.
  - The Toggl warning about "unapproved timesheets". 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl)
  - ✏️ **Confirmed:** team members forget to submit time (the quote above). Whether people approve the time: [?]
- Keep projects within budget: budget alerts in Harvest, Bonsai and Productive. 🌐 [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/time-tracking) · [Productive](https://productive.io/budgeting/). From people: [?]
- ✏️ **New, confirmed:** know how much has already been invoiced per project. "Is there a way to track how much has been invoiced to date for a Project", "I’m looking for a running total of the invoice values" 🗣 [Clockify forum](https://forum.clockify.me/t/tracking-invoiced-amounts-for-a-project/3426)
- ✏️ **New, confirmed:** send the invoice to several people at the client. "Most of my clients require sending invoices to a manager and Accounts Receivable." 🗣 [Clockify forum](https://forum.clockify.me/t/is-there-a-way-to-send-invoices-to-multiple-email-addresses/1900)
- Bill clients in their own language and currency: Stripe has 41 locales, and Clockify invoice labels can be translated. 🌐 [Stripe](https://docs.stripe.com/invoicing/customize) · [Clockify](https://clockify.me/help/projects/invoicing). From people: [?]

**Pains** (methods and channels from research.md)
- ✏️ **Changed: rate mistakes.**
  - Was: "Toggl checks for them, so they happen often", which was invented.
  - **Now:** the fear of billing wrong is confirmed. "making me paranoid I’m going to bill time incorrectly to the wrong client." 🗣 Harvest App Store. "the resources don’t bill out at the same rate for every project" 🗣 [Clockify forum](https://forum.clockify.me/t/tracking-invoiced-amounts-for-a-project/3426)
  - **How often** these mistakes happen: [?]. Toggl's check itself: 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl)
- **Marking billed time by hand.**
  - Fact: Clockify has an "Invoiced" tag and bulk marking. 🌐 [Clockify](https://clockify.me/help/projects/invoicing)
  - ✏️ **Confirmed as a pain:** "it seems that the ‘Invoiced’ status of all my entries is now lost." 🗣 [Clockify forum](https://forum.clockify.me/t/invoiced-status-not-imported-after-csv-import/3710)
- ✏️ **New, confirmed: sending to several recipients by hand.** "I am currently emailing the invoice to myself and then forwarding it to multiple email addresses." 🗣 [Clockify forum](https://forum.clockify.me/t/is-there-a-way-to-send-invoices-to-multiple-email-addresses/1900)
- **Control lives in different places:** a tab in Toggl, a tag in Clockify, and a dashboard that Harvest and Bonsai only claim. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Harvest](https://www.getharvest.com/features/invoicing-and-payments) · [Bonsai](https://www.hellobonsai.com/invoicing). Partly confirmed as a pain: the "running total" request above.
- **Money budgets cost more:** Clockify money budgets need Pro. 🌐 [Clockify pricing](https://clockify.me/pricing). As a pain: [?]
- Which bothers them most: [?]

**Trust triggers** (control and less admin)
- *Reassures* (H):
  - Warnings come **before** the problem (budget, overdue). 🌐 [Productive](https://productive.io/forecasting/) · [Stripe](https://docs.stripe.com/invoicing/automatic-collection)
  - Every number links to its report. 🌐 [Productive](https://productive.io/forecasting/)
  - "you keep the final say" (Xero). 🌐 [Xero](https://www.xero.com/us/accounting-software/) · O15
- *Makes them wary:*
  - ✏️ **New, confirmed:** an update that removes the information they bill from. "the complete lack of information I used to have such as billing rates and amount earned." 🗣 Harvest App Store (FR)
  - H: a tool that needs a lot of setup (Productive C8 = 3). 🌐 [Productive pricing](https://productive.io/pricing/). From people: [?]

**Quotes** 🗣 (FR):
- "making me paranoid I’m going to bill time incorrectly to the wrong client." (Harvest App Store, 2★, 2022-11-16)
- "Most of my clients require sending invoices to a manager and Accounts Receivable." ([Clockify forum](https://forum.clockify.me/t/is-there-a-way-to-send-invoices-to-multiple-email-addresses/1900), 2023-09-06)

---

## 3. Time tracker (secondary)

**Context**
- A team member who tracks their own time in someone else's workspace and doesn't bill. Toggl's Timer page shows only your own time. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · 📷 [toggl-help-timer](../screens/04-toggl-help-timer.png) · O3
- Their timesheets may need approval. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl)
- Who they are, and how many such people are in a team: [?]

**Jobs**
- Start the timer quickly, or enter time later: timer bar (description, project, tags, billable), Calendar / List / Timesheet views. 🌐 [Toggl: Timer page](https://docs.toggl.com/overview-of-the-timer-page) · Clockify's "What are you working on?" + START. 📷 [clockify-home](../screens/04-clockify-home.png)
- Track from the phone: Toggl, Clockify and Harvest have iOS apps. 🌐 [Toggl](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086) · [Clockify](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926) · [Harvest](https://apps.apple.com/us/app/harvest-time-tracker/id355395846) · O4. What they do there: [?]

**Pains**
- H: forgetting to submit time, and a forgotten or lost timer.
  - From the biller's side: "sometimes employees forget to submit their time sheet before they leave work". 🗣 Clockify App Store (FR)
  - Forgetting the timer: "Sometimes I forget to stop a timer". 🗣 Harvest App Store (FR)
  - Whether the authors are team members: [?]
- H: the member gets asked to fix time after the fact. 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl). From people: [?]

**Trust triggers** (control and less admin)
- [?] There's no data from team members.
- H: "less admin" for them means quick entry without extra fields. Control means seeing only their own time and not seeing rates or invoices without access (📄 CLAUDE.md §4 Team). How team members feel about tracking and approvals: [?]

**Quote:** [?]. FR has no quotes that are certainly from a team member.

---

## Why Solo biller is the primary persona

1. **They do the whole key task alone.**
   - The key task is "track time → invoice → send → paid" (CLAUDE.md §1). Only the Solo biller goes through every step.
   - The Team biller has the same chain plus approvals. The Time tracker does only the first step.
   - If the flow works for the Solo biller, it's the core for the other two.
2. **Their pains are confirmed in their own words.**
   - Confirmed: losing time, paid versus owed outside the tool, no payment from the invoice, rates behind a paywall (FR).
   - Solo users describe themselves in reviews and the forum ("Sole Proprietor", "Solopreneurs", "independent contractor").
3. ✏️ **Removed:** "the brief's metrics describe one person, not a team". This was invented (see [personas-review](personas-review.md), P43).
4. **They're first in the brief's audience:** "Freelancers and solo specialists" (CLAUDE.md §2).

**What this choice doesn't rest on:** we don't know if Solo billers are the majority of users. The share of solo freelancers versus teams is [?]: reviews don't show shares. Check this choice in interviews (question #2 in personas-review) before the design is final.
