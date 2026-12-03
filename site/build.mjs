import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import overview from "./content/overview.mjs";
import { stages as rawStages } from "./content/stages/index.mjs";
import walkthrough from "./content/walkthrough.mjs";
import adoption from "./content/adoption.mjs";
import { renderSystemMap, systemMapStyles } from "./diagrams/system-map.mjs";
import { stageFigures, stageFigureStyles } from "./diagrams/stage-figures.mjs";
import { brandMark, icon } from "./icons.mjs";
import { searchMarkup, searchStyles } from "./search.mjs";

const BRAND = overview.title;
const CONTEXT = "Agentic SDLC Framework";
const THEME_KEY = "closed-loop-theme";

const source = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(source, "dist");

const escape = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const stages = rawStages.map((stage, index) => ({
  ...stage,
  group: "The 5 stages",
  href: `stages/${stage.id}/`,
  index,
}));

const pages = [overview, ...stages, walkthrough, adoption];

const searchIndex = [
  {
    title: overview.title,
    section: "Framework",
    excerpt: overview.description,
    href: "",
    keywords: "overview closed loop control loops sdlc agentic reflexive engineering inversions principles",
  },
  {
    title: overview.agreement.title,
    section: "Overview · Working agreement",
    excerpt: overview.agreement.intro,
    href: "#working-agreement",
    keywords: overview.agreement.questions.map(({ question, answer }) => `${question} ${answer}`).join(" "),
  },
  ...overview.inversions.map((inv) => ({
    title: inv.title,
    section: "Overview · Core shift",
    excerpt: inv.to,
    href: "#inversions",
    keywords: `${inv.from} ${inv.to}`,
  })),
  ...stages.flatMap((s) => [
    {
      title: `${s.num} · ${s.title}`,
      section: s.loopTag,
      excerpt: s.description,
      href: s.href,
      keywords: `${s.lede} ${s.shift.oldWay} ${s.shift.newFundamental}`,
    },
    ...s.mechanics.map((m) => ({
      title: m.title,
      section: `${s.num} · ${s.title}`,
      excerpt: m.text,
      href: `${s.href}#${m.id}`,
      keywords: `${s.title} ${s.loopTag}`,
    })),
    {
      title: s.example.title,
      section: `${s.num} · ${s.title} · Example`,
      excerpt: s.example.context,
      href: `${s.href}#example`,
      keywords: `${s.example.artifact} ${s.example.reading}`,
    },
    {
      title: `Failure modes · ${s.title}`,
      section: `${s.num} · ${s.title}`,
      excerpt: s.failures[0].when,
      href: `${s.href}#failures`,
      keywords: s.failures.map((f) => `${f.when} ${f.response}`).join(" "),
    },
  ]),
  {
    title: walkthrough.title,
    section: "Practical guides",
    excerpt: walkthrough.description,
    href: walkthrough.href,
    keywords: "order cancellation fast lane documentation fix walkthrough example trace",
  },
  ...walkthrough.feature.timeline.map((step) => ({
    title: `${step.num} · ${step.headline}`,
    section: "End-to-End Walkthrough",
    excerpt: step.whatHappens,
    href: `${walkthrough.href}#step-${step.stageId}`,
    keywords: `${step.stage} ${step.artifact}`,
  })),
  {
    title: adoption.title,
    section: "Practical guides",
    excerpt: adoption.description,
    href: adoption.href,
    keywords: "adoption sizing small team startup org anti-patterns failure modes pilot",
  },
  ...adoption.antipatterns.items.map((ap) => ({
    title: ap.name,
    section: "Anti-patterns",
    excerpt: ap.symptom,
    href: `${adoption.href}#ap-${ap.num}`,
    keywords: `${ap.cause} ${ap.fix}`,
  })),
];

const searchJSON = JSON.stringify(searchIndex).replaceAll("<", "\\u003c");

function header(base) {
  return `<header class="topbar"><div class="topbar-inner">
    <div class="brand-group">
      <button class="mobile-toggle icon-button js-only" type="button" data-menu aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button>
      <a class="brand" href="${base}" aria-label="${BRAND} home">${brandMark}<span>${BRAND}</span></a>
      <span class="brand-divider"></span>
      <span class="brand-context">${CONTEXT}</span>
    </div>
    <div class="header-actions">
      <button class="search-trigger js-only" data-open-search type="button" aria-label="Search the framework">${icon("search", 17)}<span>Search…</span><kbd data-shortcut>⌘ K</kbd></button>
      <button class="theme-trigger icon-button js-only" type="button" data-theme-toggle aria-label="Use dark theme">${icon("sun", 19)}${icon("moon", 19)}</button>
    </div>
  </div></header>`;
}

function navLink(page, current, base) {
  const isStage = page.index !== undefined;
  const label = page.navTitle || page.title;
  return `<a class="nav-link${isStage ? " stage-link" : ""}" ${page.id === current.id ? 'aria-current="page"' : ""} href="${base}${page.href}">
    ${isStage ? `<span class="nav-number">${page.num}</span>` : icon(page.id, 17)}<span>${escape(label)}</span>
  </a>`;
}

function sidebar(current, base) {
  const groups = [
    ["Framework", [overview]],
    ["The 5 stages", stages],
    ["Practical guides", [walkthrough, adoption]],
  ];
  return `<button class="nav-backdrop" data-dismiss-menu aria-label="Close navigation" tabindex="-1" hidden></button>
  <aside class="sidebar" id="sidebar"><nav aria-label="Framework navigation">
    ${groups.map(([label, links]) => `<div class="nav-group"><h2>${label}</h2>${links.map((p) => navLink(p, current, base)).join("")}</div>`).join("")}
  </nav></aside>`;
}

function breadcrumbs(page, base) {
  const isStage = page.index !== undefined;
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="${base}">${icon("book", 15)}<span>${BRAND}</span></a>
    ${page.id === "overview" ? "" : `<span class="slash">/</span>${isStage ? `<a href="${base}#stages">Stages</a><span class="slash">/</span>` : ""}<span aria-current="page">${escape(page.navTitle || page.title)}</span>`}
  </nav>`;
}

function pager(previous, next, base) {
  return `<nav class="pager" aria-label="Page navigation">
    ${previous ? `<a class="pager-previous" href="${base}${previous.href}"><small>Previous</small><strong>${escape(previous.num ? `${previous.num} · ${previous.title}` : previous.navTitle || previous.title)}</strong></a>` : "<span></span>"}
    ${next ? `<a class="pager-next" href="${base}${next.href}"><small>Next</small><strong>${escape(next.num ? `${next.num} · ${next.title}` : next.navTitle || next.title)}</strong></a>` : ""}
  </nav>`;
}

function specimen(artifact, label = "Concrete example record") {
  return `<pre class="specimen" tabindex="0" role="region" aria-label="${escape(label)}"><code>${escape(artifact)}</code></pre>`;
}

function drawFigure(figure, base, id) {
  const content = typeof figure.html === "function" ? figure.html(base) : figure.html;
  const body = id === "diagram"
    ? `<p class="dg-scroll-hint">Scroll sideways to view the full diagram.</p>
      <div class="dg-scroll" role="region" aria-labelledby="${id}-heading" tabindex="0">${content}</div>`
    : content;
  return `<figure class="engineering-figure" id="${id}" aria-labelledby="${id}-heading">
    <h2 id="${id}-heading">${escape(figure.title)}</h2>
    <div class="figure-body">${body}</div>
    <figcaption>${escape(figure.caption)}</figcaption>
  </figure>`;
}

function renderTable(table) {
  if (!table) return "";
  return `<div class="table-wrap"><table class="manual-table">
    <caption>${escape(table.caption)}</caption>
    <thead><tr>${table.headers.map((h) => `<th scope="col">${escape(h)}</th>`).join("")}</tr></thead>
    <tbody>${table.rows.map((row) => `<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map((cell) => `<td>${escape(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>`;
}

function overviewBody(base) {
  return `<header class="article-heading">
    <h1>${escape(overview.title)}</h1>
    <p class="lede">${escape(overview.lede)}</p>
  </header>

  ${renderSystemMap(base, false)}

  <section class="prose-section" id="working-agreement">
    <h2>${escape(overview.agreement.title)}</h2>
    <p class="section-intro">${escape(overview.agreement.intro)}</p>
    <dl class="decision-list">
      ${overview.agreement.questions.map(({ question, answer }) => `<div><dt>${escape(question)}</dt><dd>${escape(answer)}</dd></div>`).join("")}
    </dl>
    <p class="next-cta">The lifecycle is reflexive because evidence can change the rules for the next release. When a delayed refund confirmation opened a redundant review task, the team updated the behavior it expected and the checks that verified it. <a href="${base}walkthrough/#step-evolve">See the production decision</a>.</p>
  </section>

  <section class="prose-section" id="inversions">
    <div class="section-heading">
      <h2>What changes when an agent writes the code</h2>
    </div>
    <p class="section-intro">Most delivery workflows assume the person writing the diff builds context slowly over hours and produces changes at human typing speed. When autonomous loops generate patches in minutes, four assumptions stop holding.</p>
    <div class="inversion-grid">
      ${overview.inversions.map((inv) => `<article class="inversion-card">
        <div class="inv-head"><span class="inv-num">${inv.num}</span><h3>${escape(inv.title)}</h3></div>
        <div class="inv-compare">
          <div class="inv-old"><small>Before</small><p>${escape(inv.from)}</p></div>
          <div class="inv-new"><small>Agentic era</small><p>${escape(inv.to)}</p></div>
        </div>
      </article>`).join("")}
    </div>
  </section>

  <section class="directory-section" id="stages">
    <div class="section-heading">
      <h2>Explore the five stages</h2>
      <a class="related-link" href="${base}walkthrough/">${icon("walkthrough", 15)}End-to-end walkthrough</a>
    </div>
    <ol class="chapter-directory">
      ${stages.map((s) => `<li><a href="${base}${s.href}">
        <span class="directory-icon">${icon(s.id, 21)}</span>
        <div class="row-text">
          <div class="row-heading">
            <span class="row-number">${s.num}</span>
            <strong>${escape(s.title)}</strong>
            <span class="row-loop">${escape(s.loopTag.split(" · ")[0])}</span>
          </div>
          <p>${escape(s.description)}</p>
        </div>
        ${icon("chevron", 16)}
      </a></li>`).join("")}
    </ol>
  </section>

  <section class="prose-section" id="pillars">
    <h2>Operating properties</h2>
    <p class="section-intro">Every stage in this handbook relies on four operating properties.</p>
    <div class="pillar-grid">
      ${overview.pillars.map((p) => `<div class="pillar-card"><h3>${escape(p.label)}</h3><p>${escape(p.text)}</p></div>`).join("")}
    </div>
    <p class="next-cta">To size these stages for an existing team, see <a href="${base}adoption/">Adoption &amp; Anti-Patterns</a>, or trace a complete change in <a href="${base}walkthrough/">End-to-End Walkthrough</a>.</p>
  </section>

  <section class="prose-section" id="references">
    <h2>Further reading</h2>
    ${overview.references.map(({ author, title, url }) => `<p>${escape(author)} · <a href="${escape(url)}">${escape(title)}</a></p>`).join("")}
  </section>

  <dialog class="map-dialog" id="map-dialog" aria-label="Expanded closed-loop lifecycle diagram">
    <button class="map-close icon-button" type="button" data-close-map aria-label="Close expanded diagram">${icon("close")}</button>
    ${renderSystemMap(base, true)}
  </dialog>
  ${pager(null, stages[0], base)}`;
}

function stageBody(s, base) {
  const prev = s.index === 0 ? overview : stages[s.index - 1];
  const next = s.index === stages.length - 1 ? walkthrough : stages[s.index + 1];
  return `<header class="article-heading detail-heading">
    <div class="stage-kicker">${icon(s.id, 17)} Stage ${s.num} <span>/</span> 05 <span class="kicker-sep">·</span> <em>${escape(s.loopTag)}</em></div>
    <h1>${escape(s.title)}</h1>
    <p class="lede">${escape(s.lede)}</p>
  </header>

  <nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    <a href="#shift">The shift</a>
    <a href="#diagram">Diagram</a>
    <a href="#mechanics">Core mechanics</a>
    ${s.secondaryFigure ? '<a href="#governance">Risk matrix</a>' : ""}
    <a href="#example">Example</a>
    <a href="#failures">Failure modes</a>
    <a href="#exit">Exit signal</a>
  </nav>

  <section class="shift-box" id="shift" aria-labelledby="shift-heading">
    <h2 id="shift-heading">What changed</h2>
    <div class="shift-cols">
      <div><small>Traditional bottleneck</small><p>${escape(s.shift.oldWay)}</p></div>
      <div><small>New fundamental</small><p>${escape(s.shift.newFundamental)}</p></div>
    </div>
  </section>

  ${drawFigure(stageFigures[s.figure], base, "diagram")}

  <section class="prose-section" id="mechanics">
    <h2>Core mechanics</h2>
    <ol class="practice-steps">
      ${s.mechanics.map((m) => `<li class="practice-item" id="${m.id}"><h3>${escape(m.title)}</h3><p>${escape(m.text)}</p></li>`).join("")}
    </ol>
    ${renderTable(s.table)}
  </section>

  ${s.secondaryFigure ? drawFigure(stageFigures[s.secondaryFigure], base, "governance") : ""}

  <section class="example-box" id="example">
    <div class="example-label">${icon("terminal", 16)}Concrete example <span>/</span> Order cancellation</div>
    <h2>${escape(s.example.title)}</h2>
    <p>${escape(s.example.context)}</p>
    ${specimen(s.example.artifact, s.example.title)}
    <p class="case-reading">${escape(s.example.reading)}</p>
  </section>

  <section class="prose-section" id="failures">
    <h2>Failure modes &amp; when to intervene</h2>
    <dl class="decision-list">
      ${s.failures.map((f) => `<div><dt>${escape(f.when)}</dt><dd>${escape(f.response)}</dd></div>`).join("")}
    </dl>
  </section>

  <section class="handoff" id="exit">
    <div class="handoff-icon">${icon("handoff", 20)}</div>
    <div><h2>Exit signal</h2><p>${escape(s.exit)}</p></div>
  </section>

  ${pager(prev, next, base)}`;
}

function walkthroughBody(base) {
  return `<header class="article-heading">
    <h1>${escape(walkthrough.title)}</h1>
    <p class="lede">${escape(walkthrough.lede)}</p>
  </header>

  <section class="fast-lane" id="fast-lane">
    <div class="example-label">${icon("verify", 16)}Low-risk path</div>
    <h2>${escape(walkthrough.fastLane.title)}</h2>
    <p>${escape(walkthrough.fastLane.summary)}</p>
    <ol class="fast-steps">
      ${walkthrough.fastLane.steps.map((st) => `<li><strong>${escape(st.label)}</strong><span>${escape(st.text)}</span></li>`).join("")}
    </ol>
  </section>

  <section class="prose-section" id="order-cancellation">
    <h2>${escape(walkthrough.feature.title)}</h2>
    <p class="section-intro">${escape(walkthrough.feature.summary)}</p>

    <nav class="example-index" aria-label="Jump to stage">
      ${walkthrough.feature.timeline.map((t) => `<a href="#step-${t.stageId}"><span>${t.num}</span> ${escape(t.stage)}</a>`).join("")}
    </nav>

    <div class="walkthrough-list">
      ${walkthrough.feature.timeline.map((step) => `<article class="wt-card" id="step-${step.stageId}">
        <div class="wt-meta">
          <a class="case-stage-link" href="${base}stages/${step.stageId}/">${icon(step.stageId, 16)} Stage ${step.num} <span>/</span> ${escape(step.stage)}</a>
          <span class="wt-loop">${escape(step.loop)}</span>
        </div>
        <h3>${escape(step.headline)}</h3>
        <p>${escape(step.whatHappens)}</p>
        ${specimen(step.artifact, `${step.stage} record`)}
      </article>`).join("")}
    </div>
  </section>

  ${pager(stages.at(-1), adoption, base)}`;
}

function adoptionBody(base) {
  return `<header class="article-heading">
    <h1>${escape(adoption.title)}</h1>
    <p class="lede">${escape(adoption.lede)}</p>
  </header>

  <nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    <a href="#sizing">Right-sizing</a>
    <a href="#antipatterns">Six anti-patterns</a>
    <a href="#pilot">Try one change</a>
  </nav>

  <section class="prose-section" id="sizing">
    <h2>${escape(adoption.sizing.title)}</h2>
    <p class="section-intro">${escape(adoption.sizing.intro)}</p>
    ${renderTable({
      caption: "Incremental adoption path across team sizes",
      headers: adoption.sizing.headers,
      rows: adoption.sizing.rows,
    })}
  </section>

  <section class="prose-section" id="antipatterns">
    <h2>${escape(adoption.antipatterns.title)}</h2>
    <p class="section-intro">${escape(adoption.antipatterns.intro)}</p>
    <div class="ap-grid">
      ${adoption.antipatterns.items.map((ap) => `<article class="ap-card" id="ap-${ap.num}">
        <div class="ap-head">
          <span class="ap-num">${ap.num}</span>
          <h3>${escape(ap.name)}</h3>
        </div>
        <dl class="ap-dl">
          <div><dt>Symptom</dt><dd>${escape(ap.symptom)}</dd></div>
          <div><dt>Root cause</dt><dd>${escape(ap.cause)}</dd></div>
          <div><dt>Closed-loop fix</dt><dd>${escape(ap.fix)}</dd></div>
        </dl>
      </article>`).join("")}
    </div>
  </section>

  <section class="prose-section" id="pilot">
    <h2>${escape(adoption.monday.title)}</h2>
    <ol class="practice-steps">
      ${adoption.monday.steps.map((st) => `<li class="practice-item"><h3>${escape(st.title)}</h3><p>${escape(st.text)}</p></li>`).join("")}
    </ol>
  </section>

  ${pager(walkthrough, null, base)}`;
}

function pageHTML(page) {
  const depth = page.href.split("/").filter(Boolean).length;
  const base = depth ? "../".repeat(depth) : "./";
  const body =
    page.id === "overview"
      ? overviewBody(base)
      : page.id === "walkthrough"
        ? walkthroughBody(base)
        : page.id === "adoption"
          ? adoptionBody(base)
          : stageBody(page, base);
  const title = page.id === "overview" ? `${BRAND} · ${CONTEXT}` : `${page.title} · ${BRAND}`;
  return `<!doctype html>
<html lang="en" data-base="${base}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(page.description)}">
<link rel="icon" href="${base}assets/mark.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('${THEME_KEY}')==='dark')document.documentElement.dataset.theme='dark';}catch{}</script>
<link rel="stylesheet" href="${base}assets/handbook.css">
<script defer src="${base}assets/ui.js"></script>
<script defer src="${base}assets/search.js"></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(base)}
<div class="shell">${sidebar(page, base)}<main id="main" tabindex="-1"><article class="document">
${breadcrumbs(page, base)}
${body}
</article></main></div>
${searchMarkup()}
<script type="application/json" id="search-index">${searchJSON}</script>
</body></html>`;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(source, "assets"), path.join(output, "assets"), { recursive: true });
const baseCSS = await readFile(path.join(source, "style.css"), "utf8");
await writeFile(
  path.join(output, "assets/handbook.css"),
  [baseCSS, systemMapStyles, stageFigureStyles, searchStyles].join("\n\n"),
);
await writeFile(
  path.join(output, "assets/mark.svg"),
  brandMark.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'),
);
for (const page of pages) {
  const folder = path.join(output, page.href);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), pageHTML(page));
}
await writeFile(path.join(output, ".nojekyll"), "");
console.log(`Built ${pages.length} ${BRAND} pages in site/dist/`);
