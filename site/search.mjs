const searchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5" stroke-linecap="round"/></svg>';

export function searchMarkup() {
  return `<dialog id="search-dialog" aria-labelledby="search-dialog-title">
    <div class="guide-search-box">
      <h2 id="search-dialog-title" class="guide-search-sr">Search Reflexive Engineering</h2>
      <div class="guide-search-bar">
        ${searchIcon}
        <input type="search" id="guide-search-input" aria-label="Search Reflexive Engineering" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="guide-search-results" placeholder="Search stages, practices, diagrams, anti-patterns…" autocomplete="off" spellcheck="false" autofocus>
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
  box-sizing: border-box; padding: 0; width: min(39rem, calc(100vw - 2rem));
  max-height: 82vh; max-height: 82dvh; margin: min(11vh, 5.5rem) auto auto;
  overflow: auto; border: 1px solid var(--line); border-radius: 10px;
  color: var(--ink); background-color: var(--page); box-shadow: 0 24px 80px #0c101b42;
  color-scheme: inherit;
}
#search-dialog::backdrop { background: #0e132066; backdrop-filter: blur(2px); }
html:has(#search-dialog[open]) { overflow: hidden; }
.guide-search-box { display: flex; flex-direction: column; max-height: inherit; background: var(--page); }
.guide-search-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
.guide-search-bar {
  display: flex; align-items: center; gap: .65rem; padding: .8rem .95rem;
  border-bottom: 1px solid var(--line);
}
.guide-search-bar > svg { flex: none; width: 1.2rem; color: var(--accent); }
#guide-search-input {
  flex: 1; min-width: 0; border: 0; border-radius: 0; padding: .3rem 0;
  font: inherit; font-size: 1rem; background: transparent; color: inherit;
  -webkit-appearance: none; appearance: none;
}
#guide-search-input::-webkit-search-cancel-button,
#guide-search-input::-webkit-search-decoration { -webkit-appearance: none; appearance: none; display: none; }
#guide-search-input:focus { outline: none; }
.guide-search-bar:focus-within { box-shadow: inset 0 -2px var(--accent); }
#guide-search-input::placeholder { color: var(--subtle); opacity: 1; }
.guide-search-clear {
  flex: none; border: 0; background: transparent; padding: .22rem .45rem;
  border-radius: 5px; font-size: .78rem; font-weight: 560; color: var(--muted);
}
.guide-search-clear:hover { background: var(--hover); color: var(--ink); }
.guide-search-close {
  flex: none; border: 1px solid var(--line); border-radius: 5px;
  padding: .2rem .5rem; background: var(--paper); color: var(--muted);
  font: 550 .74rem/1.4 var(--mono); cursor: pointer;
}
.guide-search-close:hover { background: var(--hover); color: var(--ink); border-color: var(--diag-stroke); }
.guide-search-close:focus-visible, .guide-search-clear:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.guide-search-panel { flex: 1; min-height: 0; padding: .8rem .6rem; overflow: auto; overscroll-behavior: contain; }
.guide-search-label {
  margin: 0 .6rem .5rem; color: var(--subtle); font: 600 .72rem/1.5 var(--mono);
  text-transform: uppercase; letter-spacing: .06em;
}
#guide-search-results { display: grid; gap: .15rem; }
#guide-search-results a {
  display: block; padding: .6rem .75rem; border-radius: 6px; text-decoration: none;
  color: inherit; line-height: 1.4;
}
#guide-search-results a:hover,
#guide-search-results a[aria-selected="true"] { background: var(--tint); }
.guide-search-result-title { display: block; color: var(--ink); font-weight: 630; font-size: .94rem; }
.guide-search-result-section { font-weight: 450; color: var(--muted); font-size: .85rem; }
.guide-search-excerpt {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; margin-top: .18rem; font-size: .85rem; color: var(--muted);
}
.guide-search-empty { margin: .75rem .6rem 1rem; color: var(--muted); font-size: .92rem; }
.guide-search-keys {
  display: flex; flex-wrap: wrap; gap: 1rem; padding: .6rem 1.15rem;
  border-top: 1px solid var(--line); background: var(--paper); color: var(--subtle); font-size: .76rem;
}
.guide-search-keys span { display: inline-flex; gap: .25rem; align-items: center; }
.guide-search-keys kbd { font: 500 .72rem/1.4 var(--mono); border: 1px solid var(--line); background: var(--page); border-radius: 4px; padding: 0 .32rem; }
@media (max-width: 600px) {
  #search-dialog { width: calc(100vw - 1rem); margin-top: .5rem; max-height: min(90dvh, 40rem); }
  .guide-search-keys { display: none; }
}
`;
