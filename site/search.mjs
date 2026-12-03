const searchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5" stroke-linecap="round"/></svg>';

export function searchMarkup() {
  return `<dialog id="search-dialog" aria-labelledby="search-dialog-title">
    <div class="guide-search-box">
      <h2 id="search-dialog-title" class="guide-search-sr">Search the framework</h2>
      <div class="guide-search-bar">
        ${searchIcon}
        <input type="search" id="guide-search-input" aria-label="Search the framework" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="guide-search-results" placeholder="Search stages, concepts, anti-patterns…" autocomplete="off" spellcheck="false" autofocus>
        <button type="button" class="guide-search-close" aria-label="Close search">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m7 7 10 10M17 7 7 17"/></svg>
        </button>
      </div>
      <div class="guide-search-panel">
        <p class="guide-search-label" id="guide-search-label"></p>
        <div role="listbox" aria-label="Search results" id="guide-search-results"></div>
        <p class="guide-search-empty" hidden>Try a stage name, loop, or failure mode.</p>
      </div>
      <div class="guide-search-keys" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span><kbd>↵</kbd> Open</span>
        <span><kbd>Esc</kbd> Close</span>
      </div>
      <p class="guide-search-sr" aria-live="polite" aria-atomic="true" id="guide-search-status"></p>
    </div>
  </dialog>`;
}

export const searchStyles = `
#search-dialog {
  box-sizing: border-box; padding: 0; width: min(38rem, calc(100vw - 2rem));
  max-height: 82vh; max-height: 82dvh; margin: min(12vh, 6rem) auto auto;
  overflow: auto; border: 1px solid var(--line); border-radius: 12px;
  color: var(--ink); background: var(--page); box-shadow: 0 24px 90px #20203540;
  color-scheme: inherit;
}
#search-dialog::backdrop { background: #1d21315c; }
html:has(#search-dialog[open]) { overflow: hidden; }
.guide-search-box { display: flex; flex-direction: column; max-height: inherit; }
.guide-search-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
.guide-search-bar {
  display: flex; align-items: center; gap: .75rem; padding: .85rem 1rem;
  border-bottom: 1px solid var(--line);
}
.guide-search-bar > svg { flex: none; width: 1.3rem; color: var(--accent); }
#guide-search-input {
  flex: 1; min-width: 0; border: 0; border-radius: 0; padding: .35rem 0;
  font: inherit; font-size: 1.05rem; background: transparent; color: inherit;
}
#guide-search-input:focus { outline: none; }
.guide-search-bar:focus-within { box-shadow: inset 0 -2px var(--accent); }
#guide-search-input::placeholder { color: var(--subtle); opacity: 1; }
.guide-search-close {
  flex: none; display: grid; place-items: center; width: 2.15rem; height: 2.15rem;
  border: 0; border-radius: 6px; background: transparent; color: var(--muted); cursor: pointer;
}
.guide-search-close:hover { background: var(--hover); }
.guide-search-close:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.guide-search-close svg { width: 1.2rem; height: 1.2rem; }
.guide-search-panel { flex: 1; min-height: 0; padding: .85rem .6rem; overflow: auto; overscroll-behavior: contain; }
.guide-search-label {
  margin: 0 .6rem .5rem; color: var(--muted); font-size: .78rem; line-height: 1.5;
  font-weight: 650; letter-spacing: .04em;
}
#guide-search-results { display: grid; gap: .15rem; }
#guide-search-results a {
  display: block; padding: .6rem .75rem; border-radius: 6px; text-decoration: none;
  color: inherit; line-height: 1.4;
}
#guide-search-results a:hover,
#guide-search-results a[aria-selected="true"] { background: var(--tint); }
.guide-search-result-title { display: block; color: var(--ink); font-weight: 650; }
.guide-search-result-section { font-weight: 450; color: var(--muted); }
.guide-search-excerpt {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; margin-top: .15rem; font-size: .87rem; color: var(--muted);
}
.guide-search-empty { margin: .75rem .6rem 1rem; color: var(--muted); }
.guide-search-keys {
  display: flex; flex-wrap: wrap; gap: 1rem; padding: .65rem 1.2rem;
  border-top: 1px solid var(--line); color: var(--subtle); font-size: .78rem;
}
.guide-search-keys span { display: inline-flex; gap: .25rem; align-items: center; }
.guide-search-keys kbd { font: inherit; border: 1px solid var(--line); border-radius: 4px; padding: 0 .3rem; }
@media (max-width: 600px) {
  #search-dialog { width: calc(100vw - 1rem); margin-top: .5rem; max-height: min(90dvh, 40rem); }
  .guide-search-keys { display: none; }
  .guide-search-close { width: 2.75rem; height: 2.75rem; }
}
`;
