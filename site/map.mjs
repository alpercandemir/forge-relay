const handoffs = [
  { id: "principles", stage: "Engineering principles", output: "Organization policy", example: "Each service owns its writes.", column: 1, row: 1, next: "right" },
  { id: "context", stage: "Architecture & context", output: "Project contract", example: "Orders owns the dispatch decision. Payments owns refunds.", column: 2, row: 1, next: "right" },
  { id: "intent", stage: "Define intent", output: "Acceptance cases", example: "The first committed transition decides whether a paid order can be cancelled.", column: 3, row: 1, next: "right" },
  { id: "build", stage: "Build & self-check", output: "Patch and local run", example: "A lost response is replayed with the original refund identity.", column: 4, row: 1 },
  { id: "verify", stage: "Independent verification", output: "Independent PR evidence", example: "A fresh check forces dispatch and cancellation to win in turn.", column: 4, row: 3, next: "left" },
  { id: "approve", stage: "Risk-based approval", output: "Merge and release decisions", example: "Merge with cancellation disabled. Permit only a staffed pilot.", column: 3, row: 3, next: "left" },
  { id: "release", stage: "Release & observe", output: "Cohort outcomes", example: "Of twenty accepted cancellations, two still show a pending refund.", column: 2, row: 3, next: "left" },
  { id: "learn", stage: "Close the loop", output: "Production feedback", example: "A late confirmation reopens a completed refund for review.", column: 1, row: 3 },
];

const expandIcon = `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg>`;

function handoffNode(base, item, index, expanded) {
  const href = index === 0 ? "principles/" : `stages/${item.id}/`;
  const prefix = index === 0 ? "" : `<span class="lm-index">${String(index).padStart(2, "0")}</span> `;
  return `<a class="lm-node lm-${item.id}" href="${base}${href}" style="--column:${item.column};--row:${item.row}" aria-label="${index === 0 ? "" : `Stage ${index}, `}${item.stage}. ${item.output}.${expanded ? " " + item.example : ""}">
    <span class="lm-stage">${prefix}${item.stage}</span>
    <strong class="lm-artifact">${item.output}</strong>
    ${expanded ? `<span class="lm-example">${item.example}</span>` : ""}
    ${item.next ? `<span aria-hidden="true" class="lm-connector lm-${item.next}"></span>` : ""}
  </a>`;
}

export function renderMap(base, expanded = false) {
  return `<section class="lifecycle-map${expanded ? " lm-expanded" : ""}" aria-label="Lifecycle map">
    <div class="lm-panel"><div class="lm-header">
      <div><h2>Lifecycle map</h2>${expanded ? '<p>Handoffs for a paid order cancellation</p>' : ""}</div>
      ${expanded ? "" : `<button class="lm-expand" type="button" data-expand-map aria-label="Expand lifecycle map" title="Expand lifecycle map">${expandIcon}</button>`}
    </div>
    <div class="lm-board" role="group" aria-label="Engineering principles and seven lifecycle handoffs">
      ${handoffs.map((item, index) => handoffNode(base, item, index, expanded)).join("")}
      <div class="lm-wiring">
        <svg viewBox="0 0 1000 54" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path class="lm-forward-path" d="M875 0V53"/>
          <path class="lm-feedback-path" d="M125 54V33Q125 27 131 27H619Q625 27 625 21V1"/>
        </svg>
        <span class="lm-down-tip" aria-hidden="true"></span><span class="lm-back-tip" aria-hidden="true"></span>
        <a class="lm-feedback-link" href="${base}stages/intent/#describe-the-observable-outcome"><span class="lm-feedback-mobile">Feedback to Define intent</span><span>Add the late-confirmation case</span></a>
      </div>
    </div></div>
  </section>`;
}

export const mapStyles = `
.lifecycle-map {
  --lm-canvas: #19223a;
  --lm-card: #222d47;
  --lm-edge: #64718e;
  --lm-wire: #a9b4cf;
  --lm-feedback: #a7dfd2;
  --lm-pad: clamp(7px, 1.02cqi, 15px);
  container: lifecycle / inline-size;
  width: 100%;
  min-width: 0;
  color: #f4f4ff;
  color-scheme: dark;
}
.lm-panel {
  overflow: hidden;
  border: 1px solid #323d56;
  border-radius: 10px;
  background-color: var(--lm-canvas);
  background-image: radial-gradient(#bdc9eb19 .65px, transparent .8px);
  background-size: 14px 14px;
}
.lm-header {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;
  padding: 16px 20px 12px;
}
.lm-header h2 {
  margin: 0; font-family: inherit; color: #f4f4ff;
  font-size: 1.1rem; font-weight: 600; line-height: 1.5; letter-spacing: -.025em;
}
.lm-header p { margin: .2rem 0 0; color: #c2cbe1; font-size: .94rem; }
.lm-expanded .lm-header { padding-right: 55px; }
.lm-expand {
  display: none; place-items: center; flex: none; width: 32px; height: 32px;
  border: 1px solid #606b87; border-radius: 5px; background: var(--lm-card); color: #dce1f2; padding: 0;
}
.js .lm-expand { display: grid; }
.lm-expand:hover, .lm-expand:focus-visible { color: white; border-color: #b9bfd8; }
.lm-board {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  grid-template-rows: auto 54px auto;
  padding: 0 calc(20px - var(--lm-pad)) 20px;
}
.lm-node {
  grid-column: var(--column); grid-row: var(--row);
  position: relative; display: flex; flex-direction: column; justify-content: center;
  min-width: 0; min-height: 80px; margin-inline: var(--lm-pad);
  padding: 9px clamp(8px,1.1cqi,15px); text-decoration: none;
  border: 1px solid var(--lm-edge); border-radius: 5px; background: var(--lm-card);
  color: #f6f5ff; line-height: 1.35;
}
.lm-node:hover, .lm-node:focus-visible { border-color: #c4c8ed; background: #303a58; }
.lm-node:focus-visible, .lm-feedback-link:focus-visible, .lm-expand:focus-visible {
  outline: 2px solid #ddd8ff; outline-offset: 2px; z-index: 1;
}
.lm-stage { display: block; color: #c1cce4; font-size: .8rem; line-height: 1.35; }
.lm-index { font: .79rem/1.3 var(--mono); color: #aca8ed; margin-inline-end: .22rem; }
.lm-artifact { display: block; margin-top: .32rem; font-size: 1.02rem; line-height: 1.26; font-weight: 595; letter-spacing: -.015em; }
.lm-example { display: block; margin-top: .6rem; padding-top: .55rem; border-top: 1px solid #49546d; color: #ccd4e6; font-size: .92rem; line-height: 1.5; }
.lm-expanded .lm-node { justify-content: flex-start; padding-block: .85rem; }
.lm-principles { border-style: dashed; background: #20293f; }
.lm-connector { position: absolute; top: 50%; display: block; width: calc(2 * var(--lm-pad) + 1px); height: 1px; background: var(--lm-wire); pointer-events: none; }
.lm-connector::after, .lm-down-tip, .lm-back-tip {
  display: block; width: 6px; height: 6px; border-top: 1px solid currentColor; border-right: 1px solid currentColor; color: var(--lm-wire);
}
.lm-connector::after { content: ""; position: absolute; top: -2.5px; }
.lm-right { left: calc(100% + 1px); }
.lm-right::after { right: 3px; transform: rotate(45deg); }
.lm-left { right: calc(100% + 1px); }
.lm-left::after { left: 3px; transform: rotate(-135deg); }
.lm-wiring { position: relative; grid-column: 1 / -1; grid-row: 2; }
.lm-wiring svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.lm-wiring path { fill: none; vector-effect: non-scaling-stroke; stroke-width: 1; }
.lm-forward-path { stroke: var(--lm-wire); }
.lm-feedback-path { stroke: var(--lm-feedback); stroke-dasharray: 4 3; }
.lm-down-tip, .lm-back-tip { position: absolute; }
.lm-down-tip { left: 87.5%; bottom: 3px; transform: translateX(-50%) rotate(135deg); }
.lm-back-tip { left: 62.5%; top: 3px; color: var(--lm-feedback); transform: translateX(-50%) rotate(-45deg); }
.lm-feedback-link {
  position: absolute; top: 50%; left: 37.5%; transform: translate(-50%,-50%);
  display: block; text-align: center; padding: 3px 6px; border-radius: 3px;
  background: var(--lm-canvas); color: var(--lm-feedback); font-size: .8rem; line-height: 1.4;
  text-decoration: underline dashed; text-underline-offset: 3px; white-space: nowrap;
}
.lm-feedback-link:hover { color: white; text-decoration-style: solid; }
.lm-feedback-mobile { display: none; }
@container lifecycle (max-width: 685px) {
  .lm-header { padding: 12px 14px 8px; }
  .lm-board { display: block; padding: 0 14px 14px 28px; }
  .lm-node {
    display: grid; grid-template-columns: minmax(0,.95fr) minmax(0,1.12fr);
    gap: 0 .6rem; align-items: center; min-height: 42px; padding: 7px 9px;
    margin: 0; border-radius: 4px;
  }
  .lm-node + .lm-node { margin-top: 8px; }
  .lm-node::before {
    content: ""; position: absolute; top: calc(100% + 1px); left: .8rem; height: 8px; border-left: 1px solid var(--lm-wire);
  }
  .lm-node::after {
    content: ""; position: absolute; top: calc(100% + 2px); left: calc(.8rem - 2px);
    width: 4px; height: 4px; border: solid var(--lm-wire); border-width: 0 1px 1px 0; transform: rotate(45deg);
  }
  .lm-learn::before, .lm-learn::after, .lm-connector, .lm-wiring svg, .lm-down-tip, .lm-back-tip { display: none; }
  .lm-artifact { margin: 0; font-size: .92rem; }
  .lm-stage { font-size: .79rem; }
  .lm-example { grid-column: 1 / -1; margin-top: .45rem; padding-top: .4rem; }
  .lm-expanded .lm-node { padding-block: .6rem; }
  .lm-wiring { margin-top: .55rem; }
  .lm-feedback-link {
    position: static; transform: none; display: inline-block; padding: 0 .3rem; white-space: normal;
    text-align: left; font-size: .81rem;
  }
  .lm-feedback-mobile { display: block; color: #c0cddd; font-size: .78rem; }
  .lm-wiring::before {
    content: ""; position: absolute; left: -12px; top: -.6rem; bottom: .5rem; width: .7rem;
    border-left: 1px dashed var(--lm-feedback); border-bottom: 1px dashed var(--lm-feedback);
  }
  .lm-stage::before {
    content: ""; position: absolute; left: -13px; top: -9px; height: calc(100% + 11px); border-left: 1px dashed var(--lm-feedback);
  }
  .lm-principles .lm-stage::before { display: none; }
  .lm-context .lm-stage::before { top: 50%; height: calc(50% + 2px); width: .7rem; border-top: 1px dashed var(--lm-feedback); }
  .lm-context .lm-stage::after { content: ""; position: absolute; left: -6px; top: calc(50% - 2px); width: 4px; height: 4px; border-top: 1px solid var(--lm-feedback); border-right: 1px solid var(--lm-feedback); transform: rotate(45deg); }
  .lm-learn .lm-stage::after { content: ""; position: absolute; left: -13px; top: 50%; width: .7rem; border-top: 1px dashed var(--lm-feedback); }
}
`;
