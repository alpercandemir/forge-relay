// Each drawing uses the same 96-unit isometric workspace.
const stages = [
  {
    id: "context",
    label: "Context",
    drawing: `
      <path class="lm-left" d="m9 61 38 20v5L9 66Z"/>
      <path class="lm-right" d="m47 81 39-22v5L47 86Z"/>
      <path class="lm-top" d="m9 61 38-22 39 20-39 22Z"/>
      <path class="lm-left" d="m9 47 38 20v5L9 52Z"/>
      <path class="lm-right" d="m47 67 39-22v5L47 72Z"/>
      <path class="lm-top" d="m9 47 38-22 39 20-39 22Z"/>
      <path class="lm-left" d="m9 33 38 20v5L9 38Z"/>
      <path class="lm-right" d="m47 53 39-22v5L47 58Z"/>
      <path class="lm-top" d="m9 33 38-22 39 20-39 22Z"/>
      <path class="lm-detail" d="m25 33 22-13 22 11-22 13Z M35 28l22 11 M37 39l22-13"/>
      <path class="lm-glint" d="m11 33 35 18"/> `,
  },
  {
    id: "intent",
    label: "Intent",
    drawing: `
      <path class="lm-right" d="m22 24 6-4 47 24v42l-6 4-47-24Z"/>
      <path class="lm-left" d="m17 18 6-4 32 16 13 19v34l-6 4-45-23Z"/>
      <path class="lm-top" d="m17 18 32 16 13 19v34L17 64Z"/>
      <path class="lm-right" d="m49 34 13 19-13-7Z"/>
      <path class="lm-detail" d="m25 37 4 2v4l-4-2Z m9 5 15 8 M25 48l4 2v4l-4-2Z m9 5 19 10 M25 59l4 2v4l-4-2Z m9 5 12 6"/>
      <path class="lm-glint" d="m18 19 29 15"/> `,
  },
  {
    id: "build",
    label: "Build",
    drawing: `
      <path class="lm-left" d="m12 54 35 18v17L12 71Z"/>
      <path class="lm-right" d="m47 72 35-20v17L47 89Z"/>
      <path class="lm-top" d="m12 54 35-20 35 18-35 20Z"/>
      <path class="lm-detail" d="m23 60 34-20 m-24 25 34-20 M23 48l34 18 m-24-24 35 18 M24 61v16 M36 67v16 M59 65v16 M71 59v16"/>
      <path class="lm-construction" d="M28 36v12 m39-13v12 M48 44v15"/>
      <path class="lm-left" d="m28 22 20 10v16L28 38Z"/>
      <path class="lm-right" d="m48 32 19-11v16L48 48Z"/>
      <path class="lm-top" d="m28 22 19-11 20 10-19 11Z"/>
      <path class="lm-glint" d="m29 22 18 9"/> `,
  },
  {
    id: "verify",
    label: "Verify",
    drawing: `
      <path class="lm-right" d="m18 22 8-5c9 1 18-1 24-5l27 21v20c0 16-10 28-22 34l-8 4-16-17-13-25Z"/>
      <path class="lm-top" d="M18 22c10 2 19-1 25-5 6 8 15 15 26 19v21c0 16-9 27-22 34-17-13-29-30-29-48Z"/>
      <path class="lm-left" d="M24 31c8 0 13-1 19-4 6 6 12 12 20 16v13c0 13-6 21-16 28-14-12-23-26-23-40Z"/>
      <path class="lm-detail" d="m20 23 6-4 M70 37l6-4"/>
      <path class="lm-mint-stroke" d="m33 52 10 12 14-18"/>
      <path class="lm-glint" d="M20 22c9 2 15-1 22-4"/> `,
  },
  {
    id: "approve",
    label: "Approve",
    drawing: `
      <path class="lm-left" d="m10 70 30 15v6L10 76Z"/>
      <path class="lm-right" d="m40 85 22-12v6L40 91Z"/>
      <path class="lm-top" d="m10 70 22-12 30 15-22 12Z"/>
      <path class="lm-left" d="m23 47 12 6v25l-12-6Z"/>
      <path class="lm-right" d="m35 53 8-5v25l-8 5Z"/>
      <path class="lm-top" d="m23 47 8-5 12 6-8 5Z"/>
      <path class="lm-right" d="m31 43 43-27 6 3v12L37 58l-6-3Z"/>
      <path class="lm-top" d="m31 43 43-27 6 3-43 27Z"/>
      <path class="lm-left" d="m37 46 43-27v12L37 58Z"/>
      <path class="lm-stripe" d="m44 42 5-3 3 10-5 3Z m14-9 5-3 3 10-5 3Z m14-9 5-3 2 10-5 3Z"/>
      <ellipse class="lm-bolt" cx="32" cy="49" rx="3.1" ry="3.8" transform="rotate(-24 32 49)"/>
      <path class="lm-detail" d="m27 63 4 2 m-4 3 4 2"/> `,
  },
  {
    id: "release",
    label: "Release",
    drawing: `
      <path class="lm-left" d="m17 45 29 15v26L17 71Z"/>
      <path class="lm-right" d="m46 60 31-17v26L46 86Z"/>
      <path class="lm-interior" d="m17 45 30-17 30 15-31 17Z"/>
      <path class="lm-top" d="m17 45 30-17-10-11L8 34Z"/>
      <path class="lm-top" d="m47 28 30 15 10-12-30-15Z"/>
      <path class="lm-top" d="m17 45 29 15-9 12L7 57Z"/>
      <path class="lm-top" d="m46 60 31-17 12 8-30 18Z"/>
      <path class="lm-detail" d="m23 66 8 4 m-8 0 6 3 M55 74l8-4"/>
      <path class="lm-glint" d="m18 45 28 14 29-16"/> `,
  },
  {
    id: "learn",
    label: "Learn",
    drawing: `
      <path class="lm-top" d="m21 74 30-17 23 12-30 17Z"/>
      <path class="lm-left" d="m21 74 23 12v4L21 78Z"/>
      <path class="lm-right" d="m44 86 30-17v4L44 90Z"/>
      <path class="lm-left" d="m42 61 9 5v9l-9-4Z"/>
      <path class="lm-right" d="m51 66 6-4v9l-6 4Z"/>
      <path class="lm-right" d="m15 17 6-4 59 30v35l-6 4-59-30Z"/>
      <path class="lm-top" d="m15 17 59 30v35L15 52Z"/>
      <path class="lm-interior" d="m21 26 47 24v23L21 49Z"/>
      <path class="lm-gridline" d="m29 31 0 21 m12-15v21 m12-15v21 m12-15v21 M22 37l45 23 M22 44l45 23"/>
      <path class="lm-trace" d="m23 43 9 4 8-3 8 8 10-4 7 3"/>
      <path class="lm-glint" d="m17 18 55 28"/> `,
  },
];

const expandIcon = `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg>`;
const feedbackIcon = `<svg aria-hidden="true" viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"><path d="M13 5H5l3-3M5 5l3 3m-3 5h7a3 3 0 0 0 3-3V8"/></svg>`;

function renderDesktop(base) {
  const positions = stages.map((_, index) => 64 + index * 128);
  const links = stages.map((stage, index) => {
    const x = positions[index];
    return `<a class="lm-node" href="${base}stages/${stage.id}/" aria-label="Stage ${index + 1}, ${stage.label}">
      <rect class="lm-target" x="${x - 51}" y="1" width="102" height="140" rx="7"/>
      <g class="lm-object" transform="translate(${x - 46} 1) scale(.96)" aria-hidden="true">${stage.drawing}</g>
      <text class="lm-number" x="${x}" y="111">0${index + 1}</text>
      <text class="lm-name" x="${x}" y="133">${stage.label}</text>
    </a>`;
  }).join("");

  const connections = positions.slice(0, -1).map(x => `<path class="lm-connection" d="M${x + 44} 49h40m-5-3.5 5 3.5-5 3.5"/>`).join("");

  return `<svg class="lm-desktop" viewBox="0 0 896 182" role="group" aria-label="Seven linked stages with a return path from production to architecture">
    <g aria-hidden="true">${connections}</g>
    ${links}
    <g aria-hidden="true">
      <path class="lm-return" d="M832 145v11q0 8-8 8H538 M358 164H72q-8 0-8-8v-11"/>
      <path class="lm-return-head" d="m60 150 4-5 4 5"/>
      <text class="lm-feedback-text" x="448" y="169">Production feedback</text>
    </g>
  </svg>`;
}

function renderCompact(base) {
  const links = stages.map((stage, index) => `<a class="lm-small-link" href="${base}stages/${stage.id}/" aria-label="Stage ${index + 1}, ${stage.label}">
    <svg class="lm-object" aria-hidden="true" viewBox="0 0 96 96">${stage.drawing}</svg>
    <span><span class="lm-small-number">0${index + 1}</span><span class="lm-small-name">${stage.label}</span></span>
  </a>`).join("");
  return `<div class="lm-compact">${links}<div class="lm-small-feedback">${feedbackIcon}<span>Production feedback</span></div></div>`;
}

export function renderMap(base, expanded = false) {
  const diagram = renderDesktop(base);
  const body = expanded
    ? `<div class="lm-scroll" role="region" tabindex="0" aria-label="Explore the lifecycle stages">
         ${diagram}
       </div>
       <p class="lm-pan-hint">Scroll horizontally to explore all seven stages.</p>`
    : diagram + renderCompact(base);
  return `<section class="lifecycle-map" aria-label="Lifecycle map">
    <div class="lm-panel">
      <div class="lm-header">
        <h2>Lifecycle map</h2>
        ${expanded ? "" : `<button class="lm-expand" data-expand-map type="button" aria-label="Expand lifecycle map" title="Expand lifecycle map">${expandIcon}</button>`}
      </div>
      ${body}
    </div>
  </section>`;
}

export const mapStyles = `
.lifecycle-map {
  --lm-canvas: #171e37;
  --lm-edge: #c3bcff;
  --lm-mint: #9ee2d4;
  container: lifecycle / inline-size;
  width: 100%;
  min-width: 0;
  color: #f3f3ff;
  color-scheme: dark;
}
.lm-panel {
  overflow: hidden;
  border: 1px solid #252c4b;
  border-radius: 12px;
  background-color: var(--lm-canvas);
  background-image:
    radial-gradient(ellipse at 48% 0, #51498332, transparent 68%),
    linear-gradient(#bdcafa08 1px, transparent 1px),
    linear-gradient(90deg, #bdcafa08 1px, transparent 1px);
  background-size: auto, 24px 24px, 24px 24px;
}
.lm-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 17px 20px 6px 23px;
}
.lm-header h2 {
  color: #f0f0ff; margin: 0; font-family: inherit; font-size: 1.0625rem;
  font-weight: 600; line-height: 1.35; letter-spacing: -.025em;
}
.lm-expand {
  display: none; place-items: center; width: 30px; height: 30px;
  border: 1px solid #858bb04d; border-radius: 6px;
  background: #26304a70; color: #ced1e9; padding: 0; cursor: pointer;
}
.js .lm-expand { display: grid; }
.lm-expand:hover, .lm-expand:focus-visible { color: white; background: #394360; border-color: #aca7e4; }
.lm-desktop { display: block; width: 100%; height: auto; padding: 0 8px 6px; box-sizing: border-box; overflow: visible; }
.lm-scroll { overflow-x: auto; overscroll-behavior-x: contain; scroll-padding-inline: 60px; scrollbar-color: #71769a var(--lm-canvas); }
.lm-scroll:focus-visible { outline: 2px solid var(--lm-edge); outline-offset: -3px; }
.lm-scroll .lm-desktop { display: block; min-width: 896px; }
.lm-pan-hint { display: none; }
@container lifecycle (width < 898px) {
  .lm-pan-hint { display: block; margin: 0; padding: 9px 16px 13px; color: #c5c6dd; font: inherit; font-size: .8125rem; }
}
.lm-object { stroke: var(--lm-edge); stroke-width: 1.45; stroke-linecap: round; stroke-linejoin: round; }
.lm-object .lm-top { fill: #6966a0; }
.lm-object .lm-left { fill: #494a7a; }
.lm-object .lm-right { fill: #333c64; }
.lm-object .lm-interior { fill: #222c4b; }
.lm-object .lm-detail { fill: none; stroke: #b9b4f3; stroke-width: 1.05; }
.lm-object .lm-glint { fill: none; stroke: #e0d9ff; stroke-width: 1.45; }
.lm-object .lm-construction { fill: none; stroke: #a9a5e0; stroke-width: 1; stroke-dasharray: 2 2; }
.lm-object .lm-stripe { fill: #a8a2da; stroke: none; }
.lm-object .lm-bolt { fill: #a8a2da; }
.lm-object .lm-mint-stroke { fill: none; stroke: var(--lm-mint); stroke-width: 3.5; }
.lm-object .lm-gridline { fill: none; stroke: #646e98; stroke-width: .65; }
.lm-object .lm-trace { fill: none; stroke: var(--lm-mint); stroke-width: 2.1; }
.lm-node { text-decoration: none; outline: none; cursor: pointer; }
.lm-target { fill: transparent; stroke: transparent; stroke-width: 1.8; }
.lm-node:hover .lm-target, .lm-node:focus-visible .lm-target { fill: #8883bf16; stroke: #a8a6d5; }
.lm-node:hover .lm-name, .lm-node:focus-visible .lm-name { fill: #fff; }
.lm-number,.lm-feedback-text,.lm-small-number,.lm-small-feedback {
  font-family: var(--mono, ui-monospace, SFMono-Regular, Consolas, monospace);
}
.lm-number,.lm-name,.lm-feedback-text { text-anchor: middle; }
.lm-number { fill: #b3b4d6; font-size: 12.5px; letter-spacing: .06em; }
.lm-name { fill: #f1efff; font-family: inherit; font-size: 17px; font-weight: 540; letter-spacing: -.015em; }
.lm-connection { fill: none; stroke: #a9a5d8; stroke-width: 1.15; }
.lm-return,.lm-return-head { fill: none; stroke: #92d4c8; stroke-width: 1.1; stroke-linecap: round; }
.lm-return { stroke-dasharray: 3.5 4.5; }
.lm-feedback-text { fill: var(--lm-mint); font-size: 13px; }
.lm-compact { display: none; }
@container lifecycle (max-width: 660px) {
  .lm-desktop { display: none; }
  .lm-compact { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; padding: 9px 14px 15px; }
  .lm-header { padding: 13px 14px 2px 16px; }
  .lm-small-link,.lm-small-feedback {
    display: flex; align-items: center; gap: 10px; min-width: 0; padding: 7px;
    border: 1px solid #929bc336; border-radius: 6px; color: #f0edff; text-decoration: none; background: #22294275;
  }
  .lm-small-link:hover,.lm-small-link:focus-visible { background: #333956; border-color: #a8a6d5; }
  .lm-small-link svg { width: clamp(32px,9cqi,50px); height: auto; flex: none; }
  .lm-small-number,.lm-small-name { display: block; }
  .lm-small-number { color: #b3b4d6; font-size: .75rem; line-height: 1.25; }
  .lm-small-name { color: #f1efff; font-size: .9375rem; font-weight: 550; line-height: 1.45; }
  .lm-small-feedback { border-style: dashed; color: var(--lm-mint); gap: 6px; font-size: .75rem; line-height: 1.5; }
  .lm-small-feedback svg { flex: none; }
}
@container lifecycle (max-width: 285px) {
  .lm-compact { grid-template-columns: minmax(0,1fr); }
}
`;
