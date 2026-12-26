# Strict review: personas.md and jtbd.md

**What was reviewed:** [personas.md](personas.md) (the committed version) and [jtbd.md](jtbd.md), checked against [research.md](../research.md). **Date:** 2026-12-26.

**Statuses:**
- **Confirmed**: research.md has a source for it (a page, a screenshot or a review), and the statement says no more than the source does.
- **Hypothesis**: it rests on a source, on the brief or on a definition we chose, but it goes further: a product fact read as a person's need, a vendor's claim, data from another audience, or the brief's assumption.
- **Invented**: no source, and it's presented as a finding or slipped into the text as a detail.

**The main finding:**
- **Not one statement about people is confirmed.** Everything confirmed is a fact about competitors' products (steps, prices, features).
- Every pain, job, motive and trust trigger is a product fact read as a human need. In the strict sense, these are hypotheses.

---

## 1. Statement status table

### personas.md

| # | Block | Statement | Status | Why |
|---|---|---|---|---|
| P1 | Approach | Splitting people by behavior along the chain is the right split | Hypothesis | Our modeling choice. Research doesn't show that people differ along this axis |
| P2 | Approach | There are three behavioral segments: Solo biller, Team biller, Time tracker | Hypothesis | Inferred from 1-seat plans, per-user pricing and approval features (O2, O3). That people really form these groups: no data |
| P3 | Solo · Context | Works alone and does every step of the chain | Hypothesis | This is the persona's definition, not an observation |
| P4 | Solo · Context | Tools with 1 seat exist (Harvest Free: 1 seat, 2 projects) | Confirmed | 🌐 [free plan](https://www.getharvest.com/time-tracking/free-time-tracking-with-invoicing) |
| P5 | Solo · Context | **Comes from a time tracker on a free or cheap plan** | **Invented** | The sources confirm only the prices of plans. That people *come* from these plans isn't in research at all |
| P6 | Solo · Context | Toggl invoicing is on every plan; Clockify from Standard; Bonsai Basic has time only | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Bonsai](https://www.hellobonsai.com/pricing) |
| P7 | Solo · Jobs | Wants to turn tracked hours into an invoice | Hypothesis | Harvest's marketing claim 📷 [harvest-home](../screens/04-harvest-home.png), not people's words |
| P8 | Solo · Jobs | Wants to get paid faster | Hypothesis | Stripe's marketing claim 📷 [stripe-invoicing](../screens/04-stripe-invoicing.png) |
| P9 | Solo · Jobs | Wants to know what's unbilled and unpaid | Hypothesis | From the brief, as it says itself |
| P10 | Solo · Pains | It takes 6–8 steps from time to invoice (Toggl, Clockify, Stripe) | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) · [Stripe](https://docs.stripe.com/invoicing/dashboard) |
| P11 | Solo · Pains | **These steps are a pain** for the person | Hypothesis | The number of steps is a fact. That it bothers people: no data |
| P12 | Solo · Pains | Toggl: PDF only, "paid" by hand; Clockify: payment recorded by hand | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) |
| P13 | Solo · Pains | Doing this by hand is a pain | Hypothesis | No data from people |
| P14 | Solo · Pains | Invoicing is behind a paywall in Bonsai and Clockify | Confirmed | 🌐 [Bonsai](https://www.hellobonsai.com/pricing) · [Clockify](https://clockify.me/help/projects/invoicing) |
| P15 | Solo · Pains | The paywall is a pain, and the persona is price-sensitive | Hypothesis | No data on willingness to pay (people.md) |
| P16 | Solo · Pains | Toggl's Timer shows only time; unbilled work is in a separate tab | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) |
| P17 | Solo · Pains | Which pain bothers them most | Hypothesis ([?]) | Marked [?] in the file |
| P18 | Solo · Trust | "Paid" from the payment reassures them | Hypothesis | Marked H. Source is the Stripe feature |
| P19 | Solo · Trust | Reminders that stop by themselves reassure them | Hypothesis | Marked H. Source is Xero |
| P20 | Solo · Trust | Locked invoiced time reassures them | Hypothesis | Marked H. Source is Toggl |
| P21 | Solo · Trust | Manual upkeep makes them wary | Hypothesis | Taken from YNAB reviews 🗣, which are another audience (personal budgeting) |
| P22 | Solo · Trust | A status kept by hand makes them wary | Hypothesis | Marked H and [?] |
| P23 | Solo · Quote | No quote | Confirmed ([?]) | Research has no quotes, so [?] is correct |
| P24 | Team · Context | Leads a team or agency and bills others' time | Hypothesis | Vendors say they're "for teams" and "for service businesses" and price per user (📷 [bonsai-home](../screens/04-bonsai-home.png), 📷 [clockify-home](../screens/04-clockify-home.png)). These are vendor claims, not data about people |
| P25 | Team · Jobs | Approves the team's time before billing | Hypothesis | The Toggl warning exists 🌐 [docs](https://docs.toggl.com/invoicing-in-toggl). Whether people approve: [?] |
| P26 | Team · Jobs | Keeps projects within budget | Hypothesis | Budget alerts exist (Harvest, Bonsai, Productive). Whether people use them: no data |
| P27 | Team · Jobs | Bills clients in their own language and currency | Hypothesis | Stripe and Clockify features. Our audience's clients and their languages: [?] |
| P28 | Team · Pains | Toggl checks for a missing rate and currency mismatch | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) |
| P29 | Team · Pains | **"…so these mistakes happen often enough to check for"** | **Invented** | A conclusion about how often mistakes happen, drawn from a feature existing. No source |
| P30 | Team · Pains | Clockify has an "Invoiced" tag and bulk marking | Confirmed | 🌐 [Clockify](https://clockify.me/help/projects/invoicing) |
| P31 | Team · Pains | Control is in different places (a tab, a tag, a claimed dashboard) | Confirmed (product) / Hypothesis (as a pain) | Product fact from research.md, Three differences, item 3. As a pain: no data |
| P32 | Team · Pains | Clockify money budgets need Pro | Confirmed | 🌐 [Clockify pricing](https://clockify.me/pricing) |
| P33 | Team · Trust | Early warnings, linked numbers and "final say" reassure them | Hypothesis | Marked H. Sources: Productive, Stripe, Xero |
| P34 | Team · Trust | A tool that needs a lot of setup makes them wary | Hypothesis | Marked H. Productive C8 = 3 is our own score |
| P35 | Time tracker · Context | A team member tracks their own time and doesn't bill | Hypothesis | The persona's definition. Toggl's "only your own time" is a product fact |
| P36 | Time tracker · Context | Their timesheets may need approval | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) |
| P37 | Time tracker · Jobs | Starts the timer quickly or enters time later | Hypothesis | The timer's features exist (Toggl, Clockify). The person's need: no data |
| P38 | Time tracker · Jobs | Tracks from the phone | Hypothesis | iOS apps exist. Usage: [?] |
| P39 | Time tracker · Pains | Gets asked to fix time after the fact | Hypothesis | Marked H |
| P40 | Time tracker · Trust | "Less admin" means quick entry; control means not seeing rates | Hypothesis | Marked H. From the brief |
| P41 | Primary · Reason 1 | Solo biller is the only one doing every step | Hypothesis | True by definition (P3), not by research |
| P42 | Primary · Reason 2 | Their pains are the ones research confirms best | Confirmed (product) / Hypothesis (as pains) | The product facts are confirmed. Their being pains is not (P11, P13, P15) |
| P43 | Primary · Reason 3 | **The brief's metrics "describe one person, not a team onboarding"** | **Invented** | Our interpretation. "First invoice in week one" applies to a team just as well |
| P44 | Primary · Reason 4 | Solo freelancers come first in the brief's audience | Hypothesis | True for the brief's text, but the brief is an assumption, not research |

### jtbd.md

| # | Block | Statement | Status | Why |
|---|---|---|---|---|
| J-1 | M · situation + motivation | Turn worked hours into money received | Hypothesis | Harvest and Stripe marketing 📷 [harvest-home](../screens/04-harvest-home.png), 📷 [stripe-invoicing](../screens/04-stripe-invoicing.png) |
| J-2 | M · motivation | "…without extra effort" | Hypothesis | From the step counts (a fact) and the brief's "less admin" |
| J-3 | M · outcome | **"…be paid for all my time and get back to the work itself"** | **Invented** | Neither "all my time" (implying lost hours) nor "back to the work" has a source |
| J-4 | M · source | 6–8 steps from time to an invoice | Confirmed | See P10 |
| J-5 | J1 · job | Hours captured as I go | Hypothesis | Timer features exist. The need: no data |
| J-6 | J1 · outcome | **"…so I can bill every hour I worked"** | **Invented** | It implies people lose hours. No data on this |
| J-7 | J2 · job | Know right away what's unbilled and unpaid | Hypothesis | From the brief and from Toggl and Productive features |
| J-8 | J2 · outcome | **"…before money slips away"** | **Invented** | It implies people lose money. No data on this |
| J-9 | J2 · source | "In none of the five is control on the first screen" | Hypothesis | Confirmed only from public material. Inside the apps it's data not confirmed (research.md) |
| J-10 | J3 · job | Bill right the first time (confirmed hours, rate, currency, language, not twice) | Hypothesis | Built from Toggl and Clockify features |
| J-11 | J3 · outcome | "…without checking and fixing it afterwards" | Hypothesis | Follows from O16 and O17, but there's no data on whether people do check |
| J-12 | J4 · job | Get paid without chasing | Hypothesis | Reminders exist everywhere. That people chase clients and dislike it: no data |
| J-13 | J4 · source | "Paid" by hand is the status quo in Toggl and Clockify | Confirmed | 🌐 [Toggl](https://docs.toggl.com/invoicing-in-toggl) · [Clockify](https://clockify.me/help/projects/invoicing) |
| J-14 | J4 · outcome | "…stop keeping track of who owes what by hand" | Hypothesis | From J-13 |
| J-15 | J5 · job | Learn a budget is running out in advance | Hypothesis | Budget alerts exist (Harvest, Bonsai, Productive) |
| J-16 | J5 · outcome | "…change course in time" | Hypothesis | Generic. No data on what they do |
| J-17 | E1 | Trust my numbers and keep the final say | Hypothesis | Xero's marketing, plus the brief |
| J-18 | E2 | The business side shouldn't feel like a chore | Hypothesis | YNAB reviews 🗣, another audience, plus the brief |
| J-19 | S1 | The client sees what the amount is made of, so I'm seen as open | Hypothesis | Clockify feature. "Seen as open" has no source |
| J-20 | S2 | The client pays the way that suits them | Hypothesis | Payment methods exist (Stripe, Harvest, Bonsai) |
| J-21 | HJ1 | Stop worrying about late payment… **"so I can sleep at night and plan my month"** | Hypothesis / **Invented** (details) | The job is marked a hypothesis, but "sleep at night" and "plan my month" are invented details |
| J-22 | HJ2 | Look like a serious business… **"so I can get paid on time"** | Hypothesis / **Invented** (link) | The link "looking serious → paid on time" has no source |
| J-23 | HJ3–HJ8 | The remaining hypothesis jobs | Hypothesis | Marked correctly |
| J-24 | Matrix · importance | All cells are [?] | Confirmed ([?]) | Research has no data on importance, so this is correct |
| J-25 | Matrix · "—" | A persona doesn't do the job (for example, the Time tracker doesn't bill) | Hypothesis | Follows from the persona definitions (P3, P35), which are hypotheses |
| J-26 | Matrix · COMPETITORS | Who does what among the five competitors | Confirmed (with data not confirmed parts) | Product facts from the research.md matrix. Harvest and Bonsai are partly data not confirmed |
| J-27 | Matrix · FEATURE | Which v1 feature does which job | Hypothesis | Our mapping to CLAUDE.md §4 |
| J-28 | Conclusion · MVP core | J2, M and J4 are the core | Hypothesis | Importance comes from the brief, not research. The file says so |
| J-29 | Conclusion · J1 | J1 is "table stakes", so it's not in the core | Hypothesis | Four of five do it (confirmed). That it can't set us apart: our conclusion |
| J-30 | Conclusion · removal | Documents, cost rate, rounding, fixed price, tax, ⌘K and hidden rates do no sourced job | Confirmed (against our list) / Hypothesis (that they aren't needed) | They don't appear in the sourced jobs. But that's an **absence of data**, not evidence that nobody needs them |
| J-31 | Wording check | Job statements name no features | Hypothesis | Mostly true. But "confirmed hours" in J3 hides an approval feature, and "nudged" in J4 hides reminders |

**Totals:**

Counted in table rows.

| Status | personas.md (44 rows) | jtbd.md (31 rows) |
|---|---|---|
| Confirmed | 11, plus 2 partial (P31, P42). All of them are about products, none about people | 3, plus 2 partial (J-26, J-30) |
| Hypothesis | 28 | 21 |
| Invented | 3 (P5, P29, P43) | 3 (J-3, J-6, J-8), plus invented details in 2 hypotheses (J-21, J-22) |

**The invented statements need fixing:**
- Remove the invented outcomes and details, or move them to hypotheses: P5, P29, P43, J-3, J-6, J-8 and the details of HJ1 and HJ2.
- This is the next step. It wasn't done here, because the task was to review, not to edit.

---

## 2. The riskiest list

These statements **affect design decisions**, but their status is [?], hypothesis or invented.

| # | Statement | Design decision it drives | Status |
|---|---|---|---|
| R1 | **Solo biller is the primary persona** (P2, P3, P41–P44) | Who the whole flow, the first screen, onboarding and the metrics are built for | Hypothesis + invented (P43). The share of solo versus team users is [?] |
| R2 | **Knowing "unbilled / unpaid" right away matters** (J2, J-7, J-9) | The first screen: the timer next to "ready to bill", "unpaid / overdue" and "budgets at risk" (H1) | Hypothesis. Importance is [?]. "Nobody shows it" is unconfirmed inside the apps |
| R3 | **Many steps from time to an invoice are a pain** (P10–P11, J-2) | The "ready to bill" ledger pattern, invoice creation in a couple of clicks, the < 2 min metric (H2) | Hypothesis. The fact is confirmed, the pain is not |
| R4 | **"Paid" should come from the payment, and chasing clients is a pain** (P12–P13, P18–P19, J-12) | Stripe integration, the automatic status model, reminders that stop by themselves (H4) | Hypothesis. How clients pay (card or bank transfer) is [?]. A bank transfer can't set "paid" automatically without a bank connection |
| R5 | **People lose hours and money** ("bill every hour", "before money slips away") (J-6, J-8) | Arguments for a timer that's always visible and a ledger on the first screen | **Invented** |
| R6 | **Manual upkeep puts people off** (P21, J-18) | "No mandatory rituals", approval off by default, statuses only from data (H6) | Hypothesis. The source is another audience (YNAB) |
| R7 | **Pre-invoice mistakes are frequent** (P29) | Warnings before drafting (no rate, currency mismatch, unapproved hours) | **Invented** (frequency) |
| R8 | **The paywall on invoicing makes people switch** (P15, H3) | The "free invoicing" positioning and onboarding for people moving from Clockify Free or Bonsai Basic | Hypothesis. Willingness to pay is [?] |
| R9 | **Solo biller comes from free Toggl / Clockify** (P5) | Import from these tools, comparisons in marketing, the first-run scenario | **Invented** |
| R10 | **Clients need invoices in their own language and currency** (P27, J-10) | Language and currency at the client level, and adding invoice language to scope (H7) | Hypothesis. Clients' countries are [?] |
| R11 | **The removal candidates aren't needed** (J-30): Documents, fixed price, cost rate, tax | Cutting modules from v1 | Hypothesis based on an **absence** of data. A wrong cut is as risky as a wrong addition |
| R12 | **A member shouldn't see rates, and tracking feels like surveillance** (P40, HJ4) | The roles model and member access rights | Hypothesis. How members feel about it is [?] |

---

## 3. Three targeted questions

These were chosen to close the most risks at once.

### Q1. What exactly do people complain about in the chain "tracked time → invoice → sent → paid" in today's tools, and which step gets the most complaints?

- **Closes:** R3, R4, R5 and R7. Which steps are a pain, whether people chase payments, whether they lose hours, and which mistakes they make.
- **What counts as an answer:** reviews with a specific step and a specific complaint. For example: "I have to download the PDF and email it myself", "I forget to mark paid", "the rate was wrong".

**Where to look:**
- **App Store reviews of the competitors from research.md.** Filter by the words: invoice, PDF, paid, reminder, client, rate, currency, export.
  - Toggl Track: [App Store](https://apps.apple.com/us/app/toggl-track-hours-time-log/id1291898086)
  - Clockify: [App Store](https://apps.apple.com/us/app/clockify-time-tracker/id1304431926)
  - Harvest: [App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)
  - Stripe Dashboard: [App Store](https://apps.apple.com/app/apple-store/id978516833)
  - Bonsai: there's no App Store link in research.md; find it by name.
- **Google Play reviews** of the same apps.
  - research.md has no Google Play links, so find the apps by name. The addresses aren't verified.
  - Sort reviews by "most recent" and "critical".
- **Comments on competitor pages:**
  - the help articles on invoicing that research.md cites: [Toggl: Invoicing](https://docs.toggl.com/invoicing-in-toggl) and [Clockify: Invoicing](https://clockify.me/help/projects/invoicing).
  - Whether these pages have comment sections is data not confirmed; check it.
  - The Harvest and Bonsai help centres returned a 403 for automated access. Open them in a browser by hand.
- **Forums:** freelancer communities and the vendors' feature-request boards, if they have them. Search for "[product] invoice" plus "paid" or "PDF" or "reminder".
  - The forum addresses aren't in research.md; find them and add them to the sources.

### Q2. Who bills with these tools: one person for themselves, or someone for a team? And who chooses and pays for the tool?

- **Closes:** R1, R8, R9 and R12. Whether Solo biller is the primary persona, where these users come from, whether the paywall matters, and how team roles relate.
- **What counts as an answer:**
  - reviews where the author says "I'm a freelancer", "for my team of 5" or "our agency";
  - reviews where they mention moving from another tool;
  - reviews where they mention price as the reason they chose or left a tool.

**Where to look:**
- **App Store and Google Play** (the same links as Q1). Filter by the words: freelancer, solo, team, agency, employees, switched, moved from, price, free plan, upgrade.
- **Comments on the competitors' pricing pages**, where comments are possible:
  - Bonsai [pricing](https://www.hellobonsai.com/pricing), Clockify [pricing](https://clockify.me/pricing), Toggl [pricing](https://toggl.com/track/pricing/), Harvest [pricing](https://www.getharvest.com/pricing).
  - Whether they have comments is data not confirmed.
- **Forums:** freelancer threads like "which tool do you use for time and invoices", and "moving from Toggl / Clockify / Bonsai" threads.
- **Watch out:** reviews skew towards people who are unhappy, so the solo versus team split in reviews won't be representative. It needs checking in interviews.

### Q3. How do people find out today that money is "stuck" (hours not billed, invoice not paid, budget almost gone), and do they ask for an overview in one place?

- **Closes:** R2, R6 and R10, and partly R11. Whether the first screen with "ready to bill / unpaid / budget" matters, whether manual upkeep puts people off, and what they look for alongside time and money (documents, currencies, clients abroad).
- **What counts as an answer:**
  - complaints like "I can't see what's outstanding", "I have to run a report", "I forgot to bill";
  - requests for a dashboard or overview;
  - complaints about manual upkeep;
  - mentions of clients abroad, currencies or contracts.

**Where to look:**
- **App Store and Google Play** (the same links as Q1). Filter by the words: dashboard, overview, outstanding, unbilled, overdue, budget, report, forgot, currency, contract.
  - Pay special attention to the Harvest iOS app: research.md says it shows the uninvoiced amount ([App Store](https://apps.apple.com/us/app/harvest-time-tracker/id355395846)).
- **Comments and feature requests** on the competitors' pages. Toggl's and Clockify's pages are open. Bonsai's and Harvest's help centres are behind 403, so open them by hand.
- **Forums:** threads like "how do you track unpaid invoices", "how do you know what to bill at the end of the month", and "where do you keep contracts".

---

## Next steps

1. Collect reviews for Q1–Q3 into `research/notes/` with a link to each review and a verbatim quote. These will be the first real quotes for the personas.
2. Fix the invented statements in personas.md and jtbd.md: P5, P29, P43, J-3, J-6, J-8, and the details of HJ1 and HJ2.
3. Re-check R1 (the primary persona) after Q2. If teams dominate, the primary persona changes.
