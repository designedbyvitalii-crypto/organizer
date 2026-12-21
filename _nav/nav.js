/*
 * Navigator: builds the left sidebar from window.NAV_TREE (_nav/tree.js).
 * Each page declares the repo root via <html data-root="../"> (relative path).
 * Works from file:// and from GitHub Pages at any folder depth.
 */
(function () {
  var html = document.documentElement;
  var root = html.getAttribute("data-root") || "./";
  if (root.slice(-1) !== "/") root += "/";
  var rootUrl = new URL(root, location.href);

  function norm(href) {
    var u = new URL(href);
    u.hash = "";
    u.search = "";
    var p = u.pathname.replace(/\/index\.html$/, "/");
    return u.origin + p;
  }
  var here = norm(location.href);

  function build(nodes, depth) {
    var ul = document.createElement("ul");
    ul.className = "nav-list";
    nodes.forEach(function (n) {
      var li = document.createElement("li");
      var el;
      if (n.path) {
        el = document.createElement("a");
        var url = new URL(n.path, rootUrl).href;
        el.href = url;
        if (norm(url) === here) {
          el.className = "nav-current";
          el.setAttribute("aria-current", "page");
        }
      } else {
        el = document.createElement("span");
        el.className = "nav-branch";
      }
      el.textContent = n.title;
      el.style.paddingLeft = 12 + depth * 14 + "px";
      li.appendChild(el);
      if (n.children && n.children.length) li.appendChild(build(n.children, depth + 1));
      ul.appendChild(li);
    });
    return ul;
  }

  function mount() {
    var nav = document.createElement("nav");
    nav.className = "nav-sidebar";
    nav.setAttribute("aria-label", "Repo navigator");
    var head = document.createElement("div");
    head.className = "nav-head";
    head.textContent = "Navigator";
    nav.appendChild(head);
    nav.appendChild(build(window.NAV_TREE || [], 0));
    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add("has-nav");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
