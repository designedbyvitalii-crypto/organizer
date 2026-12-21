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
    { title: "Research summary", path: "research/research.html" }
  ]}
];
