# Organizer — Product Brief

> "Organizer" is a **working title**. There is no brand, logo or tone of voice yet.

**Repo:** https://github.com/designedbyvitalii-crypto/organizer · **Site:** https://designedbyvitalii-crypto.github.io/organizer/

**Research conclusions are in `research/research.md`.**

## 1. Product

**What:** A workspace for freelancers and small teams. It covers time tracking for yourself and team members, invoices, document storage (contracts, NDAs, briefs), client info and the essential tools for running the business side of the work, all in one place.

**Goal:** Running the business side of freelancing should take minutes, not hours. There should be no more questions like:
- "How many hours did we spend on this?"
- "What did I bill and what's still unpaid?"
- "Where's that contract?"

**Key task (the core flow):** track time on a project → turn it into an invoice → send it → see when it's paid.

**Positioning:** This replaces a stack of separate tools: Toggl/Harvest for time, Bonsai/FreshBooks for invoices, Google Drive/Notion for documents. The edge is that everything is in one place and simpler and faster than the alternatives. Control with less admin.

**Business model:** v1 is **completely free**. Monetization comes later and is out of scope for now.

## 2. Audience

- Freelancers and solo specialists: designers, developers, writers, consultants. Ages 22–50.
- Small teams of 2–10 people led by a freelancer or agency owner.
- Many work with several clients at once.
- What matters most: **control** (I can see everything) and **less admin**.

## 3. Success metrics

- Time from tracked hours to a sent invoice: **< 2 minutes**.
- A new user sends their first invoice within the first week.
- Weekly active time tracking (WAU who track time).

## 4. v1 scope (MVP)

| Module | In v1 |
|---|---|
| **Dashboard** | Running timer, hours this week, unbilled hours/amount, unpaid and overdue invoices, budgets at risk |
| **Time tracking** | Live timer + manual entry + weekly timesheet; billable/non-billable; optional rounding (6/15 min) |
| **Projects** | Belong to a client; hourly or fixed price; hour/money budget with warnings at 80% and 100% |
| **Rates** | Cascade: member → project → client (most specific wins) |
| **Invoices** | Created from unbilled time in a couple of clicks; hourly and fixed billing; multi-currency; configurable tax; statuses Draft → Sent → Viewed → Partially paid → Paid / Overdue; automatic reminders; sending by email, public link, PDF; payment via Stripe + bank details on the invoice |
| **Documents** | File storage linked to a client or project; tags; expiry dates for contracts/NDAs; search |
| **Clients** | Client card: **contacts and details** (company, contact people, email, address, tax details, currency, default rate). Links to projects, invoices and documents |
| **Team** | Roles Owner / Admin / Member. A member doesn't see rates or invoices without access. Member cost rate for margin; optional hour approval (off by default) |

**Later (not in v1):** expenses, proposals and quotes, retainers and milestones, recurring invoices, e-signatures, document templates, client portal, tasks/kanban, calendar, integrations (Google Calendar, Slack, Drive, accounting), AI features, paid plans.

## 5. Platform

- **Desktop web first**, then an adaptive layout for phones.
- **Essential on mobile:** timer, quick time entry, invoice statuses, sending a reminder. No full invoice editor.
- UI in **English**. Date, number and currency formats follow the locale.
- Light and dark themes.
- Accessibility: WCAG AA. Keyboard: hotkeys (start/stop timer) and a ⌘K command palette.

## 6. Current phase

**An interactive prototype with mock data.** No backend or real authentication, and no real payments or email sending. Data comes from local mocks (optionally persisted in localStorage). The aim is to make the key flow "time → invoice" fully clickable, along with the main screens.

**Proposed stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui. Planned backend for later: Supabase/Postgres.

## 7. Design

- **Visual direction: friendly SaaS, in the spirit of Stripe.** Clean, light, confident, with soft accents and good typography. Trustworthy, because this is about money.
- Information density is moderate: tables and numbers read easily but don't feel overloaded.
- Numbers (hours, amounts) use tabular figures. Statuses are colour badges with text labels, never colour alone.
- Empty states explain the next step ("Start the timer", "Create an invoice from 12 unbilled hours").
- The core flow should always be one click away: the timer is visible on every screen, and "Create invoice" is available from the project, client and dashboard.

## 8. Open questions (defaults assumed for now)

- First markets and invoice tax/legal requirements (EU VAT, US sales tax, e-invoicing). For now, tax is configurable and there are no country-specific rules.
- GDPR / data residency. This becomes relevant at the backend stage.
- Brand and final name.
- Deadlines, team and budget.

## 9. Repo structure

Only what's needed today. **Don't create folders in advance**: each folder is created in the lesson that needs it.

```
index.html          start page (navigator + short product description)
_nav/tree.js        navigator page tree (single source)
_nav/nav.js         builds the sidebar menu from tree.js
_nav/nav.css        navigator styles (neutral, not part of the product)
research/           research
research/research.md  research summary (competitors, benchmark, patterns, hypotheses)
research/research.html  the same summary as a page, white theme (in the navigator: Research → Research summary)
research/notes/*.html   each note as a page (in the navigator: subpages of Research summary); the .md is the source
research/screens/   screen research
research/notes/     research notes (NN-topic.md)
research/notes/people.md    what research says about people + unknowns
research/notes/personas.md  persona registry (primary marked)
research/notes/jtbd.md      jobs to be done + JTBD matrix
.nojekyll           lets GitHub Pages serve folders starting with "_"
```

Published on GitHub Pages from the root of the `main` branch.

## 10. Navigator

**Rule:** a new HTML page connects the navigator and becomes a line in `_nav/tree.js` in the same step.

Connecting it means: set `data-root` on `<html>` to the relative path to the repo root (`"./"` in the root, `"../"` one level down, `"../../"` two levels down), then add to `<head>`:

```html
<link rel="stylesheet" href="{root}_nav/nav.css">
<script src="{root}_nav/tree.js"></script>
<script src="{root}_nav/nav.js"></script>
```

In `tree.js`, paths are relative to the repo root. A branch is a node without a `path` and appears together with its first page. Nested pages (such as screen states) go in `children`. The tree contains only pages that exist.

## 11. Names

- Names of screens, personas, components, tokens and text keys are **not invented in prompts**. They are taken from the registries:
  - screens, main and contrast: `sitemap.md`
  - personas: `research/notes/personas.md` (the primary one is marked)
  - components: `design-system/inventory.md`, and from lesson 9 on `design-system/docs/`
  - color roles: `design-system/tokens.css`
  - text keys: `microcopy.md`
  - pages: `_nav/tree.js`
- If a prompt describes something by its role ("main screen", "primary persona"), find its name in the registry.
- A rename updates the registry, the navigator and all references **in the same step**.

## 12. Working rules for Claude

- Every design and code decision is checked against the key task: **time → invoice faster**.
- Don't add features from the "Later" list without an explicit request.
- Mock data should be realistic: several clients, projects in different currencies, invoices in every status, and a team of 3–4 people.
