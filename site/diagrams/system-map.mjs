import { icon } from "../icons.mjs";

const loopMeta = [
  {
    id: "all",
    label: "All loops",
    caption: "Four active stages run as three nested feedback loops over one evolving foundation. Select a stage to inspect its rules and concrete examples.",
  },
  {
    id: "inner",
    label: "Inner loop",
    caption: "Seconds to minutes — the builder plans, implements within enforced capabilities, runs the local harness, and refines or resets inside a bounded retry budget.",
  },
  {
    id: "verify",
    label: "Verification loop",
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
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-inner" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-amber)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-verify" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <marker id="${uid}-a-outer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-teal)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <!-- Verification loop (uppermost indigo dashed rail) -->
        <g class="cl-g cl-g-verify">
          <text class="cl-lbl cl-lbl-verify" x="347" y="24" text-anchor="middle">VERIFICATION LOOP · FAILED CHECK → REWORK · AMBIGUOUS SPEC → CLARIFY</text>
          <path class="cl-path cl-path-verify" d="M 573 148 V 52 Q 573 42 563 42 H 131 Q 121 42 121 52 V 144" marker-end="url(#${uid}-a-verify)"/>
          <path class="cl-path cl-path-verify" d="M 396 42 V 144" marker-end="url(#${uid}-a-verify)"/>
          <circle class="cl-dot-v" cx="396" cy="42" r="3.5"/>
        </g>

        <!-- Inner loop (amber solid arch over Stage 03) -->
        <g class="cl-g cl-g-inner">
          <text class="cl-lbl cl-lbl-inner" x="258" y="84" text-anchor="middle">INNER LOOP · REFINE OR RESET</text>
          <path class="cl-path cl-path-inner" d="M 350 148 V 108 Q 350 98 340 98 H 286 Q 276 98 276 108 V 144" marker-end="url(#${uid}-a-inner)"/>
        </g>

        <!-- Forward pipeline connectors -->
        <g class="cl-g cl-g-fwd">
          <line class="cl-fwd-line" x1="214" y1="187" x2="250" y2="187" marker-end="url(#${uid}-a-fwd)"/>
          <line class="cl-fwd-line" x1="440" y1="187" x2="476" y2="187" marker-end="url(#${uid}-a-fwd)"/>
          <line class="cl-fwd-line" x1="666" y1="187" x2="702" y2="187" marker-end="url(#${uid}-a-fwd)"/>
        </g>

        <!-- Outer production feedback loop (bottom teal dashed rail) -->
        <g class="cl-g cl-g-outer">
          <text class="cl-lbl cl-lbl-outer" x="347" y="253" text-anchor="middle">OUTER LOOP · OUTCOMES &amp; LEARNING UPDATE UPSTREAM STAGES</text>
          <path class="cl-path cl-path-outer" d="M 799 226 V 260 Q 799 270 789 270 H 131 Q 121 270 121 260 V 230" marker-end="url(#${uid}-a-outer)"/>
          <path class="cl-path cl-path-outer" d="M 573 270 V 230" marker-end="url(#${uid}-a-outer)"/>
          <path class="cl-path cl-path-outer" d="M 460 270 V 309" marker-end="url(#${uid}-a-outer)"/>
          <circle class="cl-dot-o" cx="573" cy="270" r="3.5"/>
          <circle class="cl-dot-o" cx="460" cy="270" r="3.5"/>
        </g>

        <!-- Stage 02: Intent & Spec -->
        <a class="cl-svg-node cl-n-intent" href="${base}stages/intent/">
          <rect x="28" y="148" width="186" height="78" rx="6"/>
          <text class="cl-s-num" x="43" y="170">02</text>
          <text class="cl-s-title" x="64" y="170">Intent &amp; Spec</text>
          <text class="cl-s-sub" x="43" y="193">Observable outcomes,</text>
          <text class="cl-s-sub" x="43" y="209">invariants &amp; non-goals</text>
        </a>

        <!-- Stage 03: Bounded Execution -->
        <a class="cl-svg-node cl-n-execute" href="${base}stages/execute/">
          <rect x="254" y="148" width="186" height="78" rx="6"/>
          <text class="cl-s-num" x="269" y="170">03</text>
          <text class="cl-s-title" x="290" y="170">Bounded Execution</text>
          <text class="cl-s-sub" x="269" y="193">Capabilities, scoped diff</text>
          <text class="cl-s-sub" x="269" y="209">&amp; local harness</text>
        </a>

        <!-- Stage 04: Verification & Risk -->
        <a class="cl-svg-node cl-n-verify" href="${base}stages/verify/">
          <rect x="480" y="148" width="186" height="78" rx="6"/>
          <text class="cl-s-num" x="495" y="170">04</text>
          <text class="cl-s-title" x="516" y="170">Verification &amp; Risk</text>
          <text class="cl-s-sub" x="495" y="193">Protected checks, PR</text>
          <text class="cl-s-sub" x="495" y="209">evidence &amp; risk tiers</text>
        </a>

        <!-- Stage 05: Production & Evolution -->
        <a class="cl-svg-node cl-n-evolve" href="${base}stages/evolve/">
          <rect x="706" y="148" width="186" height="78" rx="6"/>
          <text class="cl-s-num" x="721" y="170">05</text>
          <text class="cl-s-title" x="742" y="170">Production &amp; Evolve</text>
          <text class="cl-s-sub" x="721" y="193">Cohort signals, recovery</text>
          <text class="cl-s-sub" x="721" y="209">&amp; durable learning</text>
        </a>

        <!-- Stage 01: Durable Foundation Substrate -->
        <a class="cl-svg-node cl-n-foundation" href="${base}stages/foundation/">
          <rect class="cl-sub-rect" x="28" y="313" width="864" height="58" rx="6"/>
          <text class="cl-s-num" x="45" y="337">01</text>
          <text class="cl-s-title" x="67" y="337">Foundation &amp; Harness</text>
          <text class="cl-sub-tag" x="234" y="337">EVOLVING SUBSTRATE</text>
          <text class="cl-s-sub" x="45" y="357">Repo context  ·  Local reasoning  ·  Standard commands  ·  Contracts &amp; boundaries  ·  Disposable local fixtures</text>
        </a>
      </svg>

      <!-- Clean compact vertical fallback for narrow mobile viewports -->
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
.cl-schematic { margin: 26px 0 34px; }
.cl-head-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px 16px;
  padding: 15px 20px;
  border-bottom: 1px solid var(--line);
  background: var(--page);
}
.cl-schematic-expanded .cl-head-bar { padding-right: 54px; }
.cl-head-bar h2 {
  margin: 0;
  padding: 0;
  font-size: 1.04rem;
  font-weight: 620;
  letter-spacing: -.02em;
  color: var(--ink);
}
.cl-head-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.cl-seg {
  display: inline-flex;
  border: 1px solid var(--line);
  border-radius: 6px;
  overflow: hidden;
  background: var(--paper);
}
.cl-seg-btn {
  border: 0;
  background: transparent;
  padding: 5px 11px;
  font-size: .79rem;
  font-weight: 520;
  color: var(--muted);
  border-right: 1px solid var(--line);
  transition: background .12s, color .12s;
}
.cl-seg-btn:last-child { border-right: 0; }
.cl-seg-btn:hover { background: var(--hover); color: var(--ink); }
.cl-seg-btn[aria-selected="true"] { background: var(--tint); color: var(--accent); font-weight: 620; }
.cl-seg-inner[aria-selected="true"] { background: color-mix(in srgb, var(--d-amber) 14%, var(--page)); color: var(--d-amber); }
.cl-seg-outer[aria-selected="true"] { background: color-mix(in srgb, var(--d-teal) 14%, var(--page)); color: var(--d-teal); }

.cl-canvas { padding: 14px 16px 10px; background: var(--paper); }
.cl-svg { display: block; width: 100%; height: auto; }
.cl-svg text { font-family: Geist, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.cl-lbl { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 600; letter-spacing: .04em; }
.cl-lbl-verify { fill: var(--accent); }
.cl-lbl-inner { fill: var(--d-amber); }
.cl-lbl-outer { fill: var(--d-teal); }
.cl-path { fill: none; stroke-width: 1.65; }
.cl-path-verify { stroke: var(--accent); stroke-dasharray: 5 3.5; }
.cl-path-inner { stroke: var(--d-amber); }
.cl-path-outer { stroke: var(--d-teal); stroke-dasharray: 5 3.5; }
.cl-dot-v { fill: var(--accent); }
.cl-dot-o { fill: var(--d-teal); }
.cl-fwd-line { stroke: var(--diag-arrow); stroke-width: 1.6; }

.cl-svg-node { cursor: pointer; text-decoration: none; transition: opacity .18s; }
.cl-svg-node rect { fill: var(--page); stroke: var(--diag-stroke); stroke-width: 1.35; transition: stroke .14s, fill .14s; }
.cl-svg-node:hover rect, .cl-svg-node:focus-visible rect { stroke: var(--accent); fill: var(--tint); }
.cl-svg-node:focus-visible { outline: none; }
.cl-sub-rect { stroke-dasharray: 5 3; }
.cl-svg-node:hover .cl-sub-rect, .cl-svg-node:focus-visible .cl-sub-rect { stroke-dasharray: none; }
.cl-s-num { font-family: var(--mono) !important; font-size: 11.5px; font-weight: 650; fill: var(--accent); }
.cl-s-title { font-size: 13.5px; font-weight: 640; fill: var(--ink); letter-spacing: -.015em; }
.cl-s-sub { font-size: 11.5px; fill: var(--muted); }
.cl-sub-tag { font-family: var(--mono) !important; font-size: 10px; font-weight: 600; fill: var(--subtle); letter-spacing: .06em; }

.cl-g { transition: opacity .18s; }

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

.cl-mobile-list { display: none; list-style: none; margin: 0; padding: 0; gap: 8px; }
.cl-mobile-list a {
  display: flex;
  align-items: baseline;
  gap: 11px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--page);
  text-decoration: none;
}
.cl-m-num { font: 600 .78rem var(--mono); color: var(--accent); flex: none; }
.cl-mobile-list strong { display: block; font-size: .92rem; color: var(--ink); }
.cl-mobile-list span { display: block; margin-top: 2px; font-size: .81rem; color: var(--muted); }
.cl-mobile-loops { display: none; margin-top: 12px; }
.cl-mobile-loops summary { padding-block: 6px; cursor: pointer; font-size: .88rem; font-weight: 600; }
.cl-mobile-loops dl { display: grid; gap: 10px; margin: 8px 0 0; }
.cl-mobile-loops dt { font-size: .85rem; font-weight: 600; }
.cl-mobile-loops dd { margin: 2px 0 0; color: var(--muted); font-size: .85rem; line-height: 1.5; }

@media (max-width: 620px) {
  .cl-svg, .cl-seg, .cl-expand { display: none !important; }
  .cl-mobile-list { display: grid; }
  .cl-mobile-loops { display: block; }
  .cl-head-bar { padding: 13px 14px; }
  .cl-canvas { padding: 12px; }
}
`;
