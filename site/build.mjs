import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chapters } from "./content/chapters.mjs";
import { terms } from "./content/glossary.mjs";
import principles from "./content/principles.mjs";
import projectLayout from "./content/project-layout.mjs";
import { authoringFigures } from "./figures/authoring.mjs";
import { reviewFigures, pullRequestRecord } from "./figures/review.mjs";
import { operationsFigures } from "./figures/operations.mjs";
import { brandMark, icon } from "./icons.mjs";
import { renderMap, mapStyles } from "./map.mjs";
import { searchMarkup, searchStyles } from "./search.mjs";

const source = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(source, "dist");
const stagePath = (chapter) => `stages/${chapter.id}/`;
const number = (index) => String(index + 1).padStart(2, "0");
const escape = (text) => String(text).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const headingId = (term) => term.toLowerCase().replaceAll(" ", "-");

const overview = { id: "overview", title: "Overview", href: "", group: "Getting started", description: "An engineering handbook for the agentic software development lifecycle." };
const example = { id: "example", title: "Worked example", href: "example/", group: "Reference", description: "Follow one paid order cancellation from the first architectural decision through production feedback." };
const glossary = { id: "glossary", title: "Glossary", href: "glossary/", group: "Reference", description: "Definitions of the engineering terms used throughout the handbook." };
const stages = chapters.map((chapter, index) => ({ ...chapter, group: "Lifecycle stages", href: stagePath(chapter), index }));
const guides = [principles, projectLayout];
const figures = { ...authoringFigures, ...reviewFigures, ...operationsFigures };
const pages = [overview, ...guides, ...stages, example, glossary];

const searchIndex = [
  { title: "The agentic SDLC", section: "Overview", excerpt: overview.description, href: "", keywords: "lifecycle map engineering handbook overview software development stages" },
  { title: "How a passing change charged twice", section: "Overview", excerpt: "A sequential retry passed. An independent check overlapped two requests with the same key and observed two charges.", href: "#agent-roles", keywords: "agent autonomy independent evaluation demonstration receipt concurrent" },
  { title: "Try the cycle on one change", section: "Overview", excerpt: "Choose a first change, keep a short change record, and revisit the decision that needs new evidence.", href: "#first-change", keywords: "adoption getting started existing team change record" },
  ...guides.flatMap(g => [
    { title: g.title, section: g.group, excerpt: g.description, href: g.href, keywords: g.intro },
    ...g.sections.map(s => ({title: s.title, section: g.title, excerpt: s.summary, href: g.href + "#" + s.id, keywords: s.body("").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")})),
  ]),
  ...stages.flatMap(c => [
    { title: c.title, section: `Stage ${number(c.index)}`, excerpt: c.description, href: c.href, keywords: c.intro + " " + c.startingPoint },
    { title: figures[c.id].title, section: c.title, excerpt: figures[c.id].caption, href: c.href + "#diagram", keywords: "diagram " + c.practiceTitle },
    ...c.actions.map(a => ({ title: a.title, section: c.title, excerpt: a.text, href: c.href + "#" + a.id, keywords: c.practiceTitle })),
    { title: c.example.title, section: c.title, excerpt: c.example.text, href: c.href + "#example", keywords: c.example.artifact + " " + c.example.interpretation },
    { title: c.decisions.title, section: c.title, excerpt: c.decisions.cases[0].response, href: c.href + "#decisions", keywords: c.decisions.cases.map(item => item.when + " " + item.response).join(" ") },
    { title: `Handoff · ${c.title}`, section: c.title, excerpt: c.handoff, href: c.href + "#handoff", keywords: "evidence next stage" },
  ]),
  { title: pullRequestRecord.title, section: "Independent verification", excerpt: pullRequestRecord.caption, href: "stages/verify/#review-record", keywords: "pull request review PR observation revision blocked evidence register" },
  { title: "Order cancellation", section: example.title, excerpt: example.description, href: example.href, keywords: "case study running example order refunds worked example" },
  { title: "Glossary", section: "Reference", excerpt: glossary.description, href: glossary.href, keywords: "terms definitions" },
  ...terms.map(t => ({ title: t.term, section: "Glossary", excerpt: t.definition, href: glossary.href + "#" + headingId(t.term), keywords: t.stage })),
];
const searchJSON = JSON.stringify(searchIndex).replaceAll("<", "\\u003c");

function header(base) {
  return `<header class="topbar"><div class="topbar-inner">
    <div class="brand-group"><button class="mobile-toggle icon-button js-only" type="button" data-menu aria-label="Open handbook navigation" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button>
    <a class="brand" href="${base}" aria-label="Forge Relay handbook home">${brandMark}<span>Forge Relay</span></a>
    <span class="brand-divider"></span><span class="brand-context">Engineering handbook</span></div>
    <div class="header-actions"><button class="search-trigger js-only" data-open-search type="button" aria-label="Search the handbook">${icon("search",17)}<span>Search handbook</span><kbd data-shortcut>⌘ K</kbd></button>
    <button class="theme-trigger icon-button js-only" type="button" data-theme-toggle aria-label="Use dark theme">${icon("sun",19)}${icon("moon",19)}</button></div>
  </div></header>`;
}

function navLink(page, current, base) {
  const isStage = page.index !== undefined;
  return `<a class="nav-link${isStage ? " stage-link" : ""}" ${page.id === current.id ? 'aria-current="page"' : ""} href="${base}${page.href}">
    ${isStage ? `<span class="nav-number">${number(page.index)}</span>` : icon(page.icon || page.id,17)}<span>${escape(page.title)}</span></a>`;
}
function sidebar(current, base) {
  const groups = [["Getting started", [overview, ...guides]], ["Lifecycle stages", stages], ["Reference", [example, glossary]]];
  return `<button class="nav-backdrop" data-dismiss-menu aria-label="Close navigation" tabindex="-1" hidden></button><aside class="sidebar" id="sidebar"><nav aria-label="Handbook navigation">
    ${groups.map(([label, links]) => `<div class="nav-group"><h2>${label}</h2>${links.map(p => navLink(p,current,base)).join("")}</div>`).join("")}
  </nav></aside>`;
}
function breadcrumbs(page, base) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${base}">${icon("book",15)}<span>Handbook</span></a><span class="slash">/</span>${stages.some(c => c.id === page.id) ? `<a href="${base}#stages">Stages</a><span class="slash">/</span>` : ""}<span aria-current="page">${escape(page.title)}</span></nav>`;
}
function chapterRows(base) {
  return `<ol class="chapter-directory">${stages.map(c => `<li><a href="${base}${c.href}"><span class="directory-icon">${icon(c.id,22)}</span><div class="row-text"><div class="row-heading"><span class="row-number">${number(c.index)}</span><strong>${escape(c.title)}</strong></div><p>${escape(c.description)}</p></div>${icon("chevron",16)}</a></li>`).join("")}</ol>`;
}
function overviewBody(base) {
  return `<header class="article-heading"><h1>The agentic SDLC</h1>
    <p class="lede">An agent opens a pull request. Its tests pass. What did those tests actually establish, and who can decide the change is safe to ship? Follow the evidence from the first project contract to the first production failure.</p></header>
    ${renderMap(base)}
    <section class="prose-section" id="agent-roles"><h2>How a passing change charged twice</h2><p>The payment example in this repository has a simple requirement. Two calls carrying the same key should return the same receipt and issue a single charge. The first implementation remembers the receipt once the payment completes. The ordinary check calls it twice and passes.</p>
      <table class="manual-table run-results"><caption>Results from the repository’s local payment demo</caption><thead><tr><th scope="col">Candidate</th><th scope="col">Two calls in sequence</th><th scope="col">Two overlapping calls</th></tr></thead><tbody>
      <tr><th scope="row">Cache the completed receipt</th><td>One charge</td><td><strong>Two charges</strong></td></tr>
      <tr><th scope="row">Share the in-flight operation</th><td>One charge</td><td>One charge</td></tr></tbody></table>
      <p>The independent check starts the second call while the first still awaits a receipt. Both see an empty cache. The correction lets the second caller join the first operation. The review workflow then discards the old revision’s verdict and runs both checks again. This demonstration covers overlapping calls within one process. The cancellation case in the guide goes further and asks what survives a restart. <a href="${base}stages/build/#diagram">Inspect the restart trace.</a></p>
      <details class="reproduce"><summary>Reproduce the payment example</summary><p>From a checkout of this repository with Java 21+, Maven 3.9+ and Python 3.9+, run the local demo. It uses a temporary database, two prepared implementations and simulated review events.</p>${specimen("python3 scripts/demo.py --provider custom")}<p>The first revision reaches <code>CHANGES_REQUESTED</code> with passing CI and a failed evaluation. The second reaches <code>READY_FOR_HUMAN_REVIEW</code> after both checks pass.</p></details></section>
    <section class="directory-section" id="stages"><div class="section-heading"><h2>Explore the stages</h2><a class="related-link" href="${base}example/">${icon("example",15)}Worked example</a></div>${chapterRows(base)}</section>
    <section class="prose-section" id="first-change"><h2>Try the cycle on one change</h2>
      <div class="practice-item"><h3>Choose a question you can settle</h3><p>Pick an upcoming change with an owner and an observable outcome. Suppose an agent is adding a column to a report that another team imports. Ask the consumer to name a file that must still import correctly. That file gives the builder a starting point and gives the reviewer an independent way to judge the result.</p></div>
      <div class="practice-item"><h3>Keep one change record</h3><p>Use the task or design note your team already reads. At the start, record who owns the behavior, the promise to the user, and an example that would break it. As the change moves forward, attach the result of the check, who accepted the remaining risk, and what happened after release. A later reader should be able to trace a decision back to its evidence.</p></div>
      <div class="practice-item"><h3>Spend effort where the answer is uncertain</h3><p>For the report, a representative file and a successful import may settle the compatibility question. A change that moves money also needs evidence about duplicate requests and recovery after a partial failure. If a check uncovers a new product decision, return to <a href="${base}stages/intent/">intent</a>. If an incident reveals an undocumented limit in a dependency, update the <a href="${base}stages/context/">architectural context</a> so the next builder starts with that knowledge.</p></div>
    </section>
    <dialog class="map-dialog" id="map-dialog" aria-label="Expanded lifecycle map"><button class="map-close icon-button" type="button" data-close-map aria-label="Close expanded map">${icon("close")}</button>${renderMap(base,true)}</dialog>`;
}
function pager(previous, next, base) {
  return `<nav class="pager" aria-label="Page navigation">${[["Previous",previous],["Next",next]].map(([label,p]) => p ? `<a class="pager-${label.toLowerCase()}" href="${base}${p.href}"><small>${label}</small><strong>${escape(p.title)}</strong></a>` : "").join("")}</nav>`;
}
function specimen(artifact) {
  return `<pre class="specimen" tabindex="0" role="region" aria-label="Example record"><code>${escape(artifact)}</code></pre>`;
}
function drawFigure(figure, base, id, level = 2) {
  const body = typeof figure.html === "function" ? figure.html(base) : figure.html;
  return `<figure class="engineering-figure" id="${id}" aria-labelledby="${id}-heading"><h${level} id="${id}-heading">${escape(figure.title)}</h${level}><div class="figure-body">${body}</div><figcaption>${escape(figure.caption)}</figcaption></figure>`;
}
function guideBody(page, base) {
  return `<header class="article-heading"><h1>${escape(page.title)}</h1><p class="lede">${escape(page.intro)}</p></header>
    <nav class="guide-contents" aria-label="On this page"><h2>On this page</h2><ol>${page.sections.map(s => `<li><a href="#${s.id}">${escape(s.title)}</a></li>`).join("")}</ol></nav>
    ${page.sections.map(s => `<section id="${s.id}" class="prose-section manual-section"><h2>${escape(s.title)}</h2>${s.body(base)}</section>`).join("")}
    ${page === principles ? pager(overview,projectLayout,base) : pager(principles,stages[0],base)}`;
}
function detailBody(c, base) {
  return `<header class="article-heading detail-heading"><div class="stage-kicker">${icon(c.id,18)} Stage ${number(c.index)} <span>/</span> 07</div>
    <h1>${escape(c.title)}</h1><p class="lede">${escape(c.intro)}</p></header>
    <nav class="local-contents" aria-label="On this page"><span>On this page</span><a href="#diagram">Diagram</a><a href="#practice">In practice</a><a href="#example">Example</a>${c.id === "verify" ? '<a href="#review-record">PR record</a>' : ""}<a href="#decisions">Decisions</a><a href="#handoff">Handoff</a></nav>
    ${drawFigure(figures[c.id],base,"diagram")}
    <section id="start" class="prose-section"><h2>${escape(c.startTitle || "Starting point")}</h2><p>${escape(c.startingPoint)}</p>
      ${c.id === "context" ? `<p><a href="${base}project-layout/#follow-the-change">Walk from the cancellation task to its module, contract and first check.</a></p>` : ""}</section>
    <section id="practice" class="prose-section"><h2>${escape(c.practiceTitle)}</h2>
      <ol class="practice-steps">${c.actions.map(a => `<li class="practice-item" id="${a.id}"><h3>${escape(a.title)}</h3><p>${escape(a.text)}</p></li>`).join("")}</ol></section>
    <section id="example" class="example-box"><div class="example-label">${icon("terminal",17)}Worked example <span>/</span> Order cancellation</div><h2>${escape(c.example.title)}</h2>
      <p>${escape(c.example.text)}</p>${specimen(c.example.artifact)}<p class="case-reading">${escape(c.example.interpretation)}</p></section>
    ${c.id === "verify" ? drawFigure(pullRequestRecord,base,"review-record") : ""}
    <section id="decisions" class="prose-section"><h2>${escape(c.decisions.title)}</h2>
      <dl class="decision-list">${c.decisions.cases.map(item => `<div><dt>${escape(item.when)}</dt><dd>${escape(item.response)}${item.link ? `<p><a class="related-link" href="${base}${item.link.href}">${escape(item.link.text)}</a></p>` : ""}</dd></div>`).join("")}</dl>
    </section>
    <section class="handoff" id="handoff"><div class="handoff-icon">${icon("handoff")}</div><div><h2>${escape(c.handoffTitle || "Handoff")}</h2><p>${escape(c.handoff)}</p></div></section>
    ${pager(stages[c.index - 1] || projectLayout, stages[c.index + 1] || example,base)}`;
}
function exampleBody(base) {
  return `<header class="article-heading"><h1>Order cancellation</h1><p class="lede">A customer wants to cancel a paid order before dispatch. Follow the feature from its first acceptance examples through a controlled retry test and a pilot of twenty cancellations.</p></header>
    <section class="case-brief"><h2>What the customer can rely on</h2><p>If Orders has already committed the order to dispatch, the customer needs a clear refusal. If cancellation wins, the order must stay cancelled and the customer must be able to see whether their refund is pending or confirmed. Pressing cancel a second time should take them back to the same refund.</p><p>Orders and Payments keep separate records. A successful cancellation tells the team that Orders accepted the request. Establishing what happened to the money takes evidence from Payments and the provider. That distinction shapes the decisions below.</p></section>
    <nav class="example-index" aria-label="Jump to stage">${stages.map(c => `<a href="#${c.id}"><span>${number(c.index)}</span> ${escape(c.title)}</a>`).join("")}</nav>
    <div class="case-stages">${stages.map(c => `<section id="${c.id}" class="case-stage"><a class="case-stage-link" href="${base}${c.href}">${icon(c.id,17)} Stage ${number(c.index)} <span>/</span> ${escape(c.title)}</a><h2>${escape(c.example.title)}</h2><p>${escape(c.example.text)}</p>${drawFigure(figures[c.id],base,"figure-" + c.id,3)}<p class="case-reading">${escape(c.example.interpretation)}</p></section>`).join("")}</div>
    ${pager(stages.at(-1),glossary,base)}`;
}
function glossaryBody(base) {
  return `<header class="article-heading"><h1>Glossary</h1><p class="lede">The terms used in this guide, with examples from the order cancellation workflow.</p></header>
    <dl class="definitions">${terms.map(t => {
      const c = stages.find(s => s.id === t.stage);
      const action = c.actions.find(a => a.id === t.anchor);
      return `<div id="${headingId(t.term)}"><dt>${escape(t.term)}</dt><dd><p>${escape(t.definition)}</p><a class="related-link" href="${base}${c.href}#${action.id}">Stage ${number(c.index)} · ${escape(action.title)}</a></dd></div>`;
    }).join("")}</dl>${pager(example,null,base)}`;
}

function pageHTML(page) {
  const depth = page.href.split("/").filter(Boolean).length;
  const base = depth ? "../".repeat(depth) : "./";
  const body = page === overview ? overviewBody(base) : page === example ? exampleBody(base) : page === glossary ? glossaryBody(base) : guides.includes(page) ? guideBody(page,base) : detailBody(page,base);
  const title = page === overview ? "The agentic SDLC" : page.title;
  return `<!doctype html>
<html lang="en" data-base="${base}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · Forge Relay</title><meta name="description" content="${escape(page.description)}">
<link rel="icon" href="${base}assets/mark.svg" type="image/svg+xml"><link rel="preload" href="${base}assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('forge-relay-theme')==='dark') document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="${base}assets/handbook.css"><script defer src="${base}assets/ui.js"></script><script defer src="${base}assets/search.js"></script></head>
<body><a class="skip-link" href="#main">Skip to content</a>${header(base)}
<div class="shell">${sidebar(page,base)}<main id="main" tabindex="-1"><article class="document">
${breadcrumbs(page,base)}${body}</article></main></div>
${searchMarkup()}<script type="application/json" id="search-index">${searchJSON}</script></body></html>`;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(source, "assets"), path.join(output, "assets"), { recursive: true });
const stylesheets = ["style.css", "figures/authoring.css", "figures/review.css", "figures/operations.css"];
const sheets = await Promise.all(stylesheets.map(file => readFile(path.join(source,file),"utf8")));
await writeFile(path.join(output,"assets/handbook.css"), [...sheets,mapStyles,searchStyles].join("\n"));
await writeFile(path.join(output,"assets/mark.svg"), brandMark.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'));
for (const page of pages) {
  const folder = path.join(output,page.href);
  await mkdir(folder,{ recursive: true });
  await writeFile(path.join(folder,"index.html"),pageHTML(page));
}
await writeFile(path.join(output,".nojekyll"),"");
console.log(`Built ${pages.length} handbook pages in site/dist/`);
