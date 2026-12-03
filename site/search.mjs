const searchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5" stroke-linecap="round"/></svg>';

export function searchMarkup() {
  return `<dialog id="search-dialog" aria-labelledby="search-dialog-title">
    <div class="guide-search-box">
      <h2 id="search-dialog-title" class="guide-search-sr">Search Reflexive Engineering</h2>
      <div class="guide-search-bar">
        ${searchIcon}
        <input type="search" id="guide-search-input" aria-label="Search Reflexive Engineering" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="guide-search-results" placeholder="Search stages, practices, or failure modes" autocomplete="off" spellcheck="false" autofocus>
        <button type="button" class="guide-search-clear" id="guide-search-clear" hidden>Clear</button>
        <button type="button" class="guide-search-close" aria-label="Close search">Esc</button>
      </div>
      <div class="guide-search-panel">
        <p class="guide-search-label" id="guide-search-label"></p>
        <div role="listbox" aria-label="Search results" id="guide-search-results"></div>
        <p class="guide-search-empty" hidden>Try a stage name, practice, loop, or artifact.</p>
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
  box-sizing: border-box; padding: 0; width: min(38rem, calc(100vw - 32px));
  max-height: 82vh; max-height: 82dvh; margin: min(12vh, 96px) auto auto;
  overflow: auto; border: 1px solid var(--line); border-radius: 12px;
  color: var(--ink); background-color: var(--surface); box-shadow: 0 16px 48px rgba(18, 17, 15, .18);
  color-scheme: inherit;
}
#search-dialog::backdrop { background: rgba(18, 17, 15, .42); }
html:has(#search-dialog[open]) { overflow: hidden; }
.guide-search-box { display: flex; flex-direction: column; max-height: inherit; background: var(--surface); }
.guide-search-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
.guide-search-bar {
  display: flex; align-items: center; gap: 12px; padding: 12px 16px;
  border-bottom: 1px solid var(--line);
}
.guide-search-bar > svg { flex: none; width: 18px; height: 18px; color: var(--muted); }
#guide-search-input {
  flex: 1; min-width: 0; border: 0; border-radius: 0; padding: 4px 0;
  font: inherit; font-size: 1rem; background: transparent; color: inherit;
  -webkit-appearance: none; appearance: none;
}
#guide-search-input::-webkit-search-cancel-button,
#guide-search-input::-webkit-search-decoration { -webkit-appearance: none; appearance: none; display: none; }
#guide-search-input:focus { outline: none; }
.guide-search-bar:focus-within { box-shadow: inset 0 -2px var(--accent); }
#guide-search-input::placeholder { color: var(--muted); opacity: 1; }
.guide-search-clear {
  flex: none; border: 0; background: transparent; padding: 4px 8px;
  border-radius: 6px; font-size: .8125rem; font-weight: 500; color: var(--muted);
}
.guide-search-clear:hover { background: var(--hover); color: var(--ink); }
.guide-search-close {
  flex: none; border: 1px solid var(--line); border-radius: 6px;
  padding: 4px 8px; background: var(--paper); color: var(--muted);
  font: 500 .75rem/1.4 var(--mono); cursor: pointer;
}
.guide-search-close:hover { background: var(--hover); color: var(--ink); }
.guide-search-close:focus-visible, .guide-search-clear:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.guide-search-panel { flex: 1; min-height: 0; padding: 12px 8px; overflow: auto; overscroll-behavior: contain; }
.guide-search-label {
  margin: 0 12px 8px; color: var(--muted); font-size: .75rem; line-height: 1.4; font-weight: 500;
}
#guide-search-results { display: grid; gap: 2px; }
#guide-search-results a {
  display: block; padding: 10px 12px; border-radius: 8px; text-decoration: none;
  color: inherit; line-height: 1.4;
}
#guide-search-results a:hover,
#guide-search-results a[aria-selected="true"] { background: var(--tint); }
.guide-search-result-title { display: block; color: var(--ink); font-weight: 500; font-size: .9375rem; }
.guide-search-result-section { font-weight: 400; color: var(--muted); font-size: .8125rem; }
.guide-search-excerpt {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; margin-top: 2px; font-size: .8125rem; color: var(--text);
}
.guide-search-empty { margin: 12px 12px 16px; color: var(--muted); font-size: .875rem; }
.guide-search-keys {
  display: flex; flex-wrap: wrap; gap: 16px; padding: 10px 16px;
  border-top: 1px solid var(--line); background: var(--paper); color: var(--muted); font-size: .75rem;
}
.guide-search-keys span { display: inline-flex; gap: 4px; align-items: center; }
.guide-search-keys kbd { font: 400 .75rem/1.4 var(--mono); border: 1px solid var(--line); background: var(--surface); border-radius: 4px; padding: 0 6px; }
@media (max-width: 600px) {
  #search-dialog { width: calc(100vw - 16px); margin-top: 8px; max-height: min(90dvh, 640px); }
  .guide-search-keys { display: none; }
}
`;
