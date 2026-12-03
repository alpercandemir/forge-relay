(() => {
  const root = document.documentElement;
  const theme = document.querySelector("[data-theme-toggle]");
  const setThemeLabel = () =>
    theme.setAttribute("aria-label", root.dataset.theme === "dark" ? "Use light theme" : "Use dark theme");
  if (theme) {
    setThemeLabel();
    theme.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      setThemeLabel();
      try {
        localStorage.setItem("closed-loop-theme", next);
      } catch {}
    });
  }

  const shortcut = document.querySelector("[data-shortcut]");
  if (shortcut && !/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = "Ctrl K";

  const menu = document.querySelector("[data-menu]");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.querySelector("[data-dismiss-menu]");
  const main = document.getElementById("main");
  function menuState(open, restore = false) {
    document.body.classList.toggle("nav-open", open);
    backdrop.hidden = !open;
    main.inert = open;
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (open) sidebar.querySelector("[aria-current='page']")?.focus();
    else if (restore) menu.focus();
  }
  if (menu && sidebar && backdrop && main) {
    menu.addEventListener("click", () => menuState(backdrop.hidden, true));
    backdrop.addEventListener("click", () => menuState(false, true));
    sidebar.addEventListener("click", (e) => {
      if (e.target.closest("a")) menuState(false);
    });
    document.querySelector("[data-open-search]")?.addEventListener("click", () => menuState(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hidden && !document.querySelector("dialog[open]")) menuState(false, true);
      if ((e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) && !backdrop.hidden) menuState(false);
    });
    matchMedia("(min-width: 801px)").addEventListener("change", (e) => {
      if (e.matches) menuState(false);
    });
    window.addEventListener("pageshow", () => menuState(false));
  }

  // Expanded map dialog
  const mapDialog = document.getElementById("map-dialog");
  if (mapDialog) {
    document.querySelector("[data-expand-map]")?.addEventListener("click", () => mapDialog.showModal());
    mapDialog.querySelector("[data-close-map]")?.addEventListener("click", () => mapDialog.close());
    mapDialog.addEventListener("click", (e) => {
      if (e.target !== mapDialog) return;
      const bounds = mapDialog.getBoundingClientRect();
      if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) {
        mapDialog.close();
      }
    });
  }

  // Interactive loop focus filters (inline + dialog instances)
  for (const mapEl of document.querySelectorAll("[data-loop-map]")) {
    const buttons = mapEl.querySelectorAll("[data-loop-select]");
    const descs = mapEl.querySelectorAll("[data-loop-desc]");
    for (const btn of buttons) {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.loopSelect;
        mapEl.dataset.activeLoop = selected;
        for (const b of buttons) b.setAttribute("aria-selected", String(b.dataset.loopSelect === selected));
        for (const d of descs) d.hidden = d.dataset.loopDesc !== selected;
      });
    }
  }

  // Interactive Risk-Tier Governance Explorer
  for (const explorer of document.querySelectorAll("[data-risk-explorer]")) {
    const radios = explorer.querySelectorAll("input[type='radio']");
    const panels = explorer.querySelectorAll("[data-risk-panel]");
    const sync = () => {
      const active = explorer.querySelector("input[type='radio']:checked")?.value;
      for (const panel of panels) panel.hidden = panel.dataset.riskPanel !== active;
    };
    for (const radio of radios) radio.addEventListener("change", sync);
    sync();
  }
})();
