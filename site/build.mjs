import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chapters } from "./content/chapters.mjs";
import { terms } from "./content/glossary.mjs";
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
const pages = [overview, ...stages, example, glossary];

const searchIndex = [
  { title: "The agentic SDLC", section: "Overview", excerpt: overview.description, href: "", keywords: "lifecycle map engineering handbook overview software development stages" },
  ...stages.flatMap(c => [
    { title: c.title, section: `Stage ${number(c.index)}`, excerpt: c.description, href: c.href, keywords: c.intro },
    ...c.actions.map(a => ({ title: a.title, section: c.title, excerpt: a.text, href: c.href + "#practice", keywords: c.title })),
    { title: c.example.title, section: c.title, excerpt: c.example.text, href: c.href + "#example", keywords: c.example.artifact },
    { title: `Handoff · ${c.title}`, section: c.title, excerpt: c.handoff, href: c.href + "#handoff", keywords: "evidence next stage" },
  ]),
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
    ${isStage ? `<span class="nav-number">${number(page.index)}</span>` : icon(page.id,17)}<span>${escape(page.title)}</span></a>`;
}
function sidebar(current, base) {
  const groups = [["Getting started", [overview]], ["Lifecycle stages", stages], ["Reference", [example, glossary]]];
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
    <p class="lede">A software development lifecycle for engineers working with agents. Set the boundaries, agree on intent, and verify the outcome all the way into production.</p></header>
    ${renderMap(base)}
    <section class="directory-section" id="stages"><div class="section-heading"><h2>Explore the stages</h2><a class="related-link" href="${base}example/">${icon("example",15)}Worked example</a></div>${chapterRows(base)}</section>
    <section class="reading-note"><h2>Using the loop on an existing team</h2><p>Reuse the architectural context your team already trusts. A routine change can start with a short intent and a focused check. When a review or a release uncovers a new assumption, return to the earliest stage where knowing it would have changed the decision.</p></section>
    <dialog class="map-dialog" id="map-dialog" aria-label="Expanded lifecycle map"><button class="map-close icon-button" type="button" data-close-map aria-label="Close expanded map">${icon("close")}</button>${renderMap(base,true)}</dialog>`;
}
function pager(previous, next, base) {
  return `<nav class="pager" aria-label="Page navigation">${[["Previous",previous],["Next",next]].map(([label,p]) => p ? `<a class="pager-${label.toLowerCase()}" href="${base}${p.href}"><small>${label}</small><strong>${escape(p.title)}</strong></a>` : "").join("")}</nav>`;
}
function specimen(artifact) {
  return `<pre class="specimen"><code>${escape(artifact)}</code></pre>`;
}
function detailBody(c, base) {
  return `<header class="article-heading detail-heading"><div class="stage-kicker">${icon(c.id,18)} Stage ${number(c.index)} <span>/</span> 07</div>
    <h1>${escape(c.title)}</h1><p class="lede">${escape(c.intro)}</p></header>
    <nav class="local-contents" aria-label="On this page"><span>On this page</span><a href="#practice">In practice</a><a href="#example">Example</a><a href="#handoff">Handoff</a></nav>
    <section id="practice" class="prose-section"><h2>In practice</h2>${c.actions.map(a => `<div class="practice-item"><h3>${escape(a.title)}</h3><p>${escape(a.text)}</p></div>`).join("")}</section>
    <section id="example" class="example-box"><div class="example-label">${icon("terminal",17)}Worked example <span>/</span> Order cancellation</div><h2>${escape(c.example.title)}</h2>
      <p>${escape(c.example.text)}</p>${specimen(c.example.artifact)}</section>
    <section class="handoff" id="handoff"><div class="handoff-icon">${icon("handoff")}</div><div><h2>Handoff</h2><p>${escape(c.handoff)}</p></div></section>
    ${pager(stages[c.index - 1] || overview, stages[c.index + 1] || example,base)}`;
}
function exampleBody(base) {
  return `<header class="article-heading"><h1>Order cancellation</h1><p class="lede">A customer wants to cancel a paid order before dispatch. Follow the same request through seven stages, including what happens when a refund succeeds and its confirmation goes missing.</p></header>
    <nav class="example-index" aria-label="Jump to stage">${stages.map(c => `<a href="#${c.id}"><span>${number(c.index)}</span> ${escape(c.title)}</a>`).join("")}</nav>
    <div class="case-stages">${stages.map(c => `<section id="${c.id}" class="case-stage"><a class="case-stage-link" href="${base}${c.href}">${icon(c.id,17)} Stage ${number(c.index)} <span>/</span> ${escape(c.title)}</a><h2>${escape(c.example.title)}</h2><p>${escape(c.example.text)}</p>${specimen(c.example.artifact)}</section>`).join("")}</div>
    ${pager(stages.at(-1),glossary,base)}`;
}
function glossaryBody(base) {
  return `<header class="article-heading"><h1>Glossary</h1><p class="lede">The terms used in this guide, with examples from the order cancellation workflow.</p></header>
    <dl class="definitions">${terms.map(t => {
      const c = stages.find(s => s.id === t.stage);
      return `<div id="${headingId(t.term)}"><dt>${escape(t.term)}</dt><dd><p>${escape(t.definition)}</p><a class="related-link" href="${base}${c.href}">Stage ${number(c.index)} · ${escape(c.title)}</a></dd></div>`;
    }).join("")}</dl>${pager(example,null,base)}`;
}

function pageHTML(page) {
  const depth = page.href.split("/").filter(Boolean).length;
  const base = depth ? "../".repeat(depth) : "./";
  const body = page === overview ? overviewBody(base) : page === example ? exampleBody(base) : page === glossary ? glossaryBody(base) : detailBody(page,base);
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
const css = await readFile(path.join(source,"style.css"),"utf8");
await writeFile(path.join(output,"assets/handbook.css"), [css,mapStyles,searchStyles].join("\n"));
await writeFile(path.join(output,"assets/mark.svg"), brandMark.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'));
for (const page of pages) {
  const folder = path.join(output,page.href);
  await mkdir(folder,{ recursive: true });
  await writeFile(path.join(folder,"index.html"),pageHTML(page));
}
await writeFile(path.join(output,".nojekyll"),"");
console.log(`Built ${pages.length} handbook pages in site/dist/`);
