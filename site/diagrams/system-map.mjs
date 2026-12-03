import { icon } from "../icons.mjs";

const loopMeta = [
  {
    id: "all",
    label: "All loops",
    caption: "Four active stages run as three nested feedback loops over one evolving foundation. Select a stage to inspect its rules and examples.",
  },
  {
    id: "inner",
    label: "Inner loop",
    caption: "Seconds to minutes — the builder plans, implements within enforced capabilities, runs the local harness, and refines or resets inside a retry budget.",
  },
  {
    id: "verify",
    label: "Verification",
    caption: "Minutes to hours — protected checks and independent evaluation test the candidate commit SHA. Failures return to execution; missing rules return to intent.",
  },
  {
    id: "outer",
    label: "Outer loop",
    caption: "Hours to days — production outcomes and recurring review or agent friction feed durable updates back into foundation, intent, or verification checks.",
  },
];

const mobileStages = [
  { id: "foundation", num: "01", title: "Foundation & Harness", note: "Evolving substrate · repo context, local reasoning, commands" },
  { id: "intent", num: "02", title: "Intent & Specification", note: "Observable states, invariants, non-goals" },
  { id: "execute", num: "03", title: "Bounded Execution", note: "Inner loop · capabilities, local harness, retry budget" },
  { id: "verify", num: "04", title: "Verification & Risk", note: "Verification loop · protected boundary, PR evidence, risk tiers" },
  { id: "evolve", num: "05", title: "Production & Evolution", note: "Outer loop · cohort rollout, reconciliation, durable learning" },
];

export function renderSystemMap(base, expanded = false) {
  const uid = expanded ? "sm-exp" : "sm-main";
  return `<figure class="engineering-figure cl-schematic${expanded ? " cl-schematic-expanded" : ""}" id="${expanded ? "lifecycle-map-expanded" : "lifecycle-map"}" data-loop-map data-active-loop="all" aria-labelledby="${uid}-title">
    <div class="cl-head-bar">
      <div class="cl-head-text">
        <h2 id="${uid}-title">Lifecycle architecture</h2>
      </div>
      <div class="cl-head-controls">
        <div class="cl-seg" role="tablist" aria-label="Filter control loop">
          ${loopMeta.map((loop, idx) => `<button type="button" role="tab" class="cl-seg-btn cl-seg-${loop.id}" data-loop-select="${loop.id}" aria-selected="${idx === 0 ? "true" : "false"}" aria-controls="${uid}-caption">${loop.label}</button>`).join("")}
        </div>
        ${expanded ? "" : `<button class="cl-expand icon-button js-only" type="button" data-expand-map aria-label="Expand lifecycle diagram" title="Expand diagram">${icon("expand", 16)}</button>`}
      </div>
    </div>

    <div class="cl-canvas">
      <svg class="cl-svg" viewBox="0 0 920 388" role="img" aria-labelledby="${uid}-svg-t ${uid}-svg-d">
        <title id="${uid}-svg-t">Reflexive Engineering five-stage lifecycle with three nested feedback loops</title>
        <desc id="${uid}-svg-d">Four active stages—Intent and Specification, Bounded Execution, Verification and Risk, and Production and Evolution—connected by three nested feedback loops over Stage 01 Foundation and Harness.</desc>
        <defs>
          <marker id="${uid}-a-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-inner" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-amber)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-verify" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-outer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-teal)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <!-- Verification loop -->
        <g class="cl-g cl-g-verify">
          <text class="cl-lbl cl-lbl-verify" x="347" y="24" text-anchor="middle">Verification loop · Failed check → rework · Unclear spec → clarify</text>
          <path class="cl-path cl-path-verify" d="M 573 148 V 52 Q 573 42 563 42 H 131 Q 121 42 121 52 V 144" marker-end="url(#${uid}-a-verify)"/>
          <path class="cl-path cl-path-verify" d="M 396 42 V 144" marker-end="url(#${uid}-a-verify)"/>
          <circle class="cl-dot-v" cx="396" cy="42" r="3.5"/>
        </g>

        <!-- Inner loop -->
        <g class="cl-g cl-g-inner">
          <text class="cl-lbl cl-lbl-inner" x="268" y="84" text-anchor="middle">Inner loop · Refine or reset</text>
          <path class="cl-path cl-path-inner" d="M 350 148 V 108 Q 350 98 340 98 H 286 Q 276 98 276 108 V 144" marker-end="url(#${uid}-a-inner)"/>
        </g>

        <!-- Forward pipeline connectors -->
        <g class="cl-g cl-g-fwd">
          <line class="cl-fwd-line" x1="214" y1="187" x2="250" y2="187" marker-end="url(#${uid}-a-fwd)"/>
          <line class="cl-fwd-line" x1="440" y1="187" x2="476" y2="187" marker-end="url(#${uid}-a-fwd)"/>
          <line class="cl-fwd-line" x1="666" y1="187" x2="702" y2="187" marker-end="url(#${uid}-a-fwd)"/>
        </g>

        <!-- Outer production feedback loop -->
        <g class="cl-g cl-g-outer">
          <text class="cl-lbl cl-lbl-outer" x="347" y="253" text-anchor="middle">Outer loop · Outcomes &amp; learning update upstream stages</text>
          <path class="cl-path cl-path-outer" d="M 799 226 V 260 Q 799 270 789 270 H 131 Q 121 270 121 260 V 230" marker-end="url(#${uid}-a-outer)"/>
          <path class="cl-path cl-path-outer" d="M 573 270 V 230" marker-end="url(#${uid}-a-outer)"/>
          <path class="cl-path cl-path-outer" d="M 460 270 V 309" marker-end="url(#${uid}-a-outer)"/>
          <circle class="cl-dot-o" cx="573" cy="270" r="3.5"/>
          <circle class="cl-dot-o" cx="460" cy="270" r="3.5"/>
        </g>

        <!-- Stage 02 -->
        <a class="cl-svg-node cl-n-intent" href="${base}stages/intent/">
          <rect x="28" y="148" width="186" height="78" rx="8"/>
          <text class="cl-s-num" x="44" y="171">02</text>
          <text class="cl-s-title" x="66" y="171">Intent &amp; Spec</text>
          <text class="cl-s-sub" x="44" y="193">Observable outcomes,</text>
          <text class="cl-s-sub" x="44" y="209">invariants &amp; non-goals</text>
        </a>

        <!-- Stage 03 -->
        <a class="cl-svg-node cl-n-execute" href="${base}stages/execute/">
          <rect x="254" y="148" width="186" height="78" rx="8"/>
          <text class="cl-s-num" x="270" y="171">03</text>
          <text class="cl-s-title" x="292" y="171">Bounded Execution</text>
          <text class="cl-s-sub" x="270" y="193">Capabilities, scoped diff</text>
          <text class="cl-s-sub" x="270" y="209">&amp; local harness</text>
        </a>

        <!-- Stage 04 -->
        <a class="cl-svg-node cl-n-verify" href="${base}stages/verify/">
          <rect x="480" y="148" width="186" height="78" rx="8"/>
          <text class="cl-s-num" x="496" y="171">04</text>
          <text class="cl-s-title" x="518" y="171">Verification &amp; Risk</text>
          <text class="cl-s-sub" x="496" y="193">Protected checks, PR</text>
          <text class="cl-s-sub" x="496" y="209">evidence &amp; risk tiers</text>
        </a>

        <!-- Stage 05 -->
        <a class="cl-svg-node cl-n-evolve" href="${base}stages/evolve/">
          <rect x="706" y="148" width="186" height="78" rx="8"/>
          <text class="cl-s-num" x="722" y="171">05</text>
          <text class="cl-s-title" x="744" y="171">Production &amp; Evolve</text>
          <text class="cl-s-sub" x="722" y="193">Cohort signals, recovery</text>
          <text class="cl-s-sub" x="722" y="209">&amp; durable learning</text>
        </a>

        <!-- Stage 01 -->
        <a class="cl-svg-node cl-n-foundation" href="${base}stages/foundation/">
          <rect class="cl-sub-rect" x="28" y="313" width="864" height="58" rx="8"/>
          <text class="cl-s-num" x="44" y="337">01</text>
          <text class="cl-s-title" x="66" y="337">Foundation &amp; Harness</text>
          <text class="cl-sub-tag" x="226" y="337">Evolving substrate</text>
          <text class="cl-s-sub" x="44" y="357">Repo context  ·  Local reasoning  ·  Standard commands  ·  Contracts &amp; boundaries  ·  Disposable local fixtures</text>
        </a>
      </svg>

      <!-- Mobile fallback -->
      <ol class="cl-mobile-list" aria-label="Five lifecycle stages">
        ${mobileStages.map((s) => `<li><a href="${base}stages/${s.id}/"><span class="cl-m-num">${s.num}</span><div><strong>${s.title}</strong><span>${s.note}</span></div></a></li>`).join("")}
      </ol>
      <details class="cl-mobile-loops">
        <summary>How feedback moves between stages</summary>
        <dl>
          ${loopMeta.slice(1).map((loop) => `<div><dt>${loop.label}</dt><dd>${loop.caption}</dd></div>`).join("")}
        </dl>
      </details>
    </div>

    <figcaption id="${uid}-caption" aria-live="polite">
      ${loopMeta.map((loop, idx) => `<span data-loop-desc="${loop.id}"${idx === 0 ? "" : " hidden"}>${loop.caption}</span>`).join("")}
    </figcaption>
  </figure>`;
}

export const systemMapStyles = `
.cl-schematic { margin: 28px 0 40px; }
.cl-head-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}
.cl-schematic-expanded .cl-head-bar { padding-right: 56px; }
.cl-head-bar h2 {
  margin: 0;
  padding: 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--ink);
}
.cl-head-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.cl-seg {
  display: inline-flex;
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
  background: var(--paper);
}
.cl-seg-btn {
  border: 0;
  background: transparent;
  padding: 6px 12px;
  font-size: .8125rem;
  font-weight: 400;
  color: var(--muted);
  border-right: 1px solid var(--line);
  transition: background-color 140ms var(--ease), color 140ms var(--ease);
}
.cl-seg-btn:last-child { border-right: 0; }
.cl-seg-btn:hover { background: var(--hover); color: var(--ink); }
.cl-seg-btn[aria-selected="true"] { background: var(--surface); color: var(--accent); font-weight: 500; }
.cl-seg-inner[aria-selected="true"] { color: var(--d-amber); }
.cl-seg-outer[aria-selected="true"] { color: var(--d-teal); }

.cl-canvas { padding: 16px; background: var(--paper); }
.cl-svg { display: block; width: 100%; height: auto; }
.cl-svg text { font-family: Geist, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.cl-lbl { font-family: var(--mono) !important; font-size: 11px; font-weight: 500; }
.cl-lbl-verify { fill: var(--accent); }
.cl-lbl-inner { fill: var(--d-amber); }
.cl-lbl-outer { fill: var(--d-teal); }
.cl-path { fill: none; stroke-width: 1.6; }
.cl-path-verify { stroke: var(--accent); stroke-dasharray: 5 3.5; }
.cl-path-inner { stroke: var(--d-amber); }
.cl-path-outer { stroke: var(--d-teal); stroke-dasharray: 5 3.5; }
.cl-dot-v { fill: var(--accent); }
.cl-dot-o { fill: var(--d-teal); }
.cl-fwd-line { stroke: var(--diag-arrow); stroke-width: 1.5; }

.cl-svg-node { cursor: pointer; text-decoration: none; transition: opacity 160ms var(--ease); }
.cl-svg-node rect { fill: var(--surface); stroke: var(--diag-stroke); stroke-width: 1.25; transition: stroke 140ms var(--ease), fill 140ms var(--ease); }
.cl-svg-node:hover rect, .cl-svg-node:focus-visible rect { stroke: var(--accent); fill: var(--tint); }
.cl-svg-node:focus-visible { outline: none; }
.cl-sub-rect { stroke-dasharray: 5 3; }
.cl-svg-node:hover .cl-sub-rect, .cl-svg-node:focus-visible .cl-sub-rect { stroke-dasharray: none; }
.cl-s-num { font-family: var(--mono) !important; font-size: 11.5px; font-weight: 500; fill: var(--accent); }
.cl-s-title { font-size: 13.5px; font-weight: 500; fill: var(--ink); }
.cl-s-sub { font-size: 11.5px; fill: var(--muted); }
.cl-sub-tag { font-family: var(--mono) !important; font-size: 11px; font-weight: 400; fill: var(--muted); }

.cl-g { transition: opacity 160ms var(--ease); }

/* Loop filtering highlights */
.cl-schematic[data-active-loop="inner"] .cl-g-verify,
.cl-schematic[data-active-loop="inner"] .cl-g-outer,
.cl-schematic[data-active-loop="inner"] .cl-g-fwd,
.cl-schematic[data-active-loop="inner"] .cl-n-intent,
.cl-schematic[data-active-loop="inner"] .cl-n-verify,
.cl-schematic[data-active-loop="inner"] .cl-n-evolve { opacity: .22; }
.cl-schematic[data-active-loop="inner"] .cl-n-execute rect { stroke: var(--d-amber); stroke-width: 2; }

.cl-schematic[data-active-loop="verify"] .cl-g-inner,
.cl-schematic[data-active-loop="verify"] .cl-g-outer,
.cl-schematic[data-active-loop="verify"] .cl-n-evolve { opacity: .22; }
.cl-schematic[data-active-loop="verify"] .cl-n-verify rect { stroke: var(--accent); stroke-width: 2; }

.cl-schematic[data-active-loop="outer"] .cl-g-inner,
.cl-schematic[data-active-loop="outer"] .cl-g-verify,
.cl-schematic[data-active-loop="outer"] .cl-n-execute { opacity: .22; }
.cl-schematic[data-active-loop="outer"] .cl-n-evolve rect,
.cl-schematic[data-active-loop="outer"] .cl-n-foundation rect { stroke: var(--d-teal); stroke-width: 1.8; }

.cl-mobile-list { display: none; list-style: none; margin: 0; padding: 0; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); overflow: hidden; }
.cl-mobile-list li + li { border-top: 1px solid var(--soft-line); }
.cl-mobile-list a {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 12px;
  text-decoration: none;
}
.cl-m-num { font: 500 .75rem var(--mono); color: var(--accent); flex: none; }
.cl-mobile-list strong { display: block; font-size: .875rem; font-weight: 500; color: var(--ink); }
.cl-mobile-list span { display: block; margin-top: 2px; font-size: .8125rem; color: var(--muted); }
.cl-mobile-loops { display: none; margin-top: 12px; }
.cl-mobile-loops summary { padding-block: 4px; cursor: pointer; font-size: .875rem; font-weight: 500; color: var(--ink); }
.cl-mobile-loops dl { display: grid; gap: 12px; margin: 8px 0 0; }
.cl-mobile-loops dt { font-size: .8125rem; font-weight: 500; color: var(--ink); }
.cl-mobile-loops dd { margin: 2px 0 0; color: var(--text); font-size: .8125rem; line-height: 1.5; }

@media (max-width: 620px) {
  .cl-svg, .cl-seg, .cl-expand { display: none !important; }
  .cl-mobile-list { display: block; }
  .cl-mobile-loops { display: block; }
  .cl-head-bar { padding: 12px 16px; }
  .cl-canvas { padding: 12px; }
}
`;
