(() => {
  const root = document.documentElement;
  const theme = document.querySelector("[data-theme-toggle]");
  const setThemeLabel = () => theme.setAttribute("aria-label", root.dataset.theme === "dark" ? "Use light theme" : "Use dark theme");
  setThemeLabel();
  theme.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    setThemeLabel();
    try { localStorage.setItem("forge-relay-theme", next); } catch {}
  });

  const shortcut = document.querySelector("[data-shortcut]");
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = "Ctrl K";
  const menu = document.querySelector("[data-menu]");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.querySelector("[data-dismiss-menu]");
  const main = document.getElementById("main");
  function menuState(open, restore = false) {
    document.body.classList.toggle("nav-open", open);
    backdrop.hidden = !open;
    main.inert = open;
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close handbook navigation" : "Open handbook navigation");
    if (open) sidebar.querySelector("[aria-current='page']")?.focus();
    else if (restore) menu.focus();
  }
  menu.addEventListener("click", () => menuState(backdrop.hidden, true));
  backdrop.addEventListener("click", () => menuState(false, true));
  sidebar.addEventListener("click", e => { if (e.target.closest("a")) menuState(false); });
  document.querySelector("[data-open-search]").addEventListener("click", () => menuState(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !backdrop.hidden && !document.querySelector("dialog[open]")) menuState(false, true);
    if ((e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) && !backdrop.hidden) menuState(false);
  });
  matchMedia("(min-width: 801px)").addEventListener("change", e => { if (e.matches) menuState(false); });
  window.addEventListener("pageshow", () => menuState(false));

  const map = document.getElementById("map-dialog");
  if (map) {
    document.querySelector("[data-expand-map]").addEventListener("click", () => map.showModal());
    map.querySelector("[data-close-map]").addEventListener("click", () => map.close());
    map.addEventListener("click", e => {
      if (e.target !== map) return;
      const bounds = map.getBoundingClientRect();
      if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) map.close();
    });
  }
})();
