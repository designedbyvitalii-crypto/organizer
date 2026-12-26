/*
 * Navigator page tree: the single source of truth.
 * Only pages that already exist go here. A branch is added together with its first page.
 *
 * Node: { title, path?, children? }
 *   path is relative to the repo root (e.g. "research/screens/dashboard.html").
 *   A node without path is a branch (a group heading).
 *   children: nested pages (e.g. screen states), shown indented.
 */
window.NAV_TREE = [
  { title: "Home", path: "index.html" },
  { title: "Research", children: [
    { title: "Research summary", path: "research/research.html", children: [
      { title: "03 · Competitors", path: "research/notes/03-competitors.html" },
      { title: "04 · Competitor matrix", path: "research/notes/04-matrix.html" },
      { title: "05 · Control benchmark", path: "research/notes/05-benchmark.html" },
      { title: "06 · UX patterns", path: "research/notes/06-patterns.html" },
      { title: "People", path: "research/notes/people.html" },
      { title: "Personas", path: "research/notes/personas.html" },
      { title: "Jobs to be done", path: "research/notes/jtbd.html" },
      { title: "Personas review", path: "research/notes/personas-review.html" }
    ]}
  ]}
];
