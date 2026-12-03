(() => {
  const root = document.documentElement;
  const THEME_KEY = "reflexive-theme";
  const LEGACY_KEY = "closed-loop-theme";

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
        localStorage.setItem(THEME_KEY, next);
        localStorage.removeItem(LEGACY_KEY);
      } catch {}
    });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      try {
        if (localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_KEY)) return;
      } catch {}
      root.dataset.theme = e.matches ? "dark" : "light";
      setThemeLabel();
    });
  }

  const shortcut = document.querySelector("[data-shortcut]");
  if (shortcut && !/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = "Ctrl K";

  // Mobile navigation drawer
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
    if (open) {
      const active = sidebar.querySelector("[aria-current='page']");
      if (active) {
        active.focus({ preventScroll: true });
        if (active.offsetTop + active.offsetHeight > sidebar.clientHeight) {
          active.scrollIntoView({ block: "center" });
        } else {
          sidebar.scrollTop = 0;
        }
      }
    } else if (restore) menu.focus();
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

  // Expanded lifecycle map dialog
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

  // Interactive Annotated Repository Explorer (full vs compact toggle + node selection)
  for (const repo of document.querySelectorAll("[data-repo-explorer]")) {
    const viewButtons = repo.querySelectorAll("[data-repo-view]");
    const panes = repo.querySelectorAll("[data-repo-pane]");
    for (const btn of viewButtons) {
      btn.addEventListener("click", () => {
        const view = btn.dataset.repoView;
        for (const b of viewButtons) b.setAttribute("aria-selected", String(b.dataset.repoView === view));
        for (const pane of panes) pane.hidden = pane.dataset.repoPane !== view;
      });
    }
  }

  // Copy buttons for specimen, terminal, and example blocks
  for (const btn of document.querySelectorAll("[data-copy-target]")) {
    const label = btn.querySelector("[data-copy-label]");
    let timer;
    btn.addEventListener("click", async () => {
      const wrap = btn.closest("[data-copy-block]");
      const code = wrap?.querySelector("pre, code");
      if (!code) return;
      const text = code.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        btn.dataset.copied = "true";
        if (label) label.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(() => {
          delete btn.dataset.copied;
          if (label) label.textContent = "Copy";
        }, 1600);
      } catch {
        // Fallback: select text so user can press Cmd/Ctrl+C
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    });
  }

  // Scroll-spy for sticky right-side TOC
  const toc = document.querySelector(".toc-rail");
  if (toc && "IntersectionObserver" in window) {
    const links = [...toc.querySelectorAll("a[href^='#']")];
    const sections = links
      .map((link) => ({ link, el: document.getElementById(link.getAttribute("href").slice(1)) }))
      .filter((item) => item.el);
    if (sections.length) {
      const setActive = (id) => {
        for (const { link, el } of sections) {
          link.classList.toggle("is-active", el.id === id);
        }
      };
      setActive(sections[0].el.id);
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) setActive(visible[0].target.id);
        },
        { rootMargin: "-14% 0px -68% 0px", threshold: 0 },
      );
      for (const { el } of sections) observer.observe(el);
    }
  }

  // Scroll-spy for Walkthrough Closed-Loop Mini Tracker
  const tracker = document.querySelector("[data-trace-tracker]");
  if (tracker && "IntersectionObserver" in window) {
    const steps = [...document.querySelectorAll("[data-trace-step]")];
    const nodes = [...tracker.querySelectorAll("[data-track-stage]")];
    const statusText = tracker.querySelector("[data-track-status]");
    const loopPill = tracker.querySelector("[data-track-loop]");
    const activate = (stepEl) => {
      if (!stepEl) return;
      const stageId = stepEl.dataset.traceStage;
      const loopName = stepEl.dataset.traceLoop || "";
      const loopTone = stepEl.dataset.traceTone || "substrate";
      const headline = stepEl.dataset.traceLabel || "";
      for (const node of nodes) {
        node.classList.toggle("is-active", node.dataset.trackStage === stageId);
      }
      tracker.dataset.activeTone = loopTone;
      if (statusText) statusText.textContent = headline;
      if (loopPill) {
        loopPill.textContent = loopName;
        loopPill.hidden = !loopName;
      }
    };
    if (steps.length) {
      activate(steps[0]);
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) activate(visible[0].target);
        },
        { rootMargin: "-22% 0px -58% 0px", threshold: 0 },
      );
      for (const step of steps) observer.observe(step);
    }
  }

  // Local non-persistent Quick Start checklist counter
  const qsList = document.querySelector("[data-quickstart-list]");
  if (qsList) {
    const boxes = [...qsList.querySelectorAll("input[type='checkbox']")];
    const counter = document.querySelector("[data-quickstart-count]");
    const update = () => {
      const checked = boxes.filter((b) => b.checked).length;
      if (counter) counter.textContent = checked ? `${checked} / ${boxes.length} checked` : `${boxes.length} practices`;
    };
    for (const box of boxes) box.addEventListener("change", update);
    update();
  }
})();
