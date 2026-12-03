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
const CONTEXT = "Engineering Operating Model";
const SITE_URL = "https://alpercandemir.github.io/forge-relay/";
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

const keyTopicLinks = [
  { label: "Agent-Ready Repo", href: "stages/foundation/#repo-design" },
  { label: "Context Architecture", href: "stages/foundation/#context-architecture" },
  { label: "Local Reasoning", href: "stages/foundation/#local-reasoning" },
  { label: "Engineering Interface", href: "stages/foundation/#engineering-interface" },
  { label: "Autonomy & Security", href: "stages/execute/#autonomy-security" },
  { label: "PR Evidence Packet", href: "stages/verify/#pr-evidence" },
  { label: "Bootstrapping", href: "adoption/#bootstrapping" },
  { label: "Effectiveness & Economics", href: "adoption/#effectiveness" },
];

const stageSearchExtras = (s) => {
  const extras = [];
  if (s.repoDesign) {
    extras.push({
      title: s.repoDesign.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.repoDesign.principle,
      href: `${s.href}#${s.repoDesign.id}`,
      keywords: "repository layout tree AGENTS.md docs contracts harness Taskfile minimal discoverability",
    });
  }
  if (s.contextArchitecture) {
    extras.push({
      title: s.contextArchitecture.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.contextArchitecture.principle,
      href: `${s.href}#${s.contextArchitecture.id}`,
      keywords: "context routing progressive disclosure AGENTS.md scoped versioned on demand entry point",
    });
  }
  if (s.localReasoning) {
    extras.push({
      title: s.localReasoning.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.localReasoning.principle,
      href: `${s.href}#${s.localReasoning.id}`,
      keywords: "architecture modularity cohesion coupling context cost local reasoning monolith contracts",
    });
  }
  if (s.engineeringInterface) {
    extras.push({
      title: s.engineeringInterface.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.engineeringInterface.principle,
      href: `${s.href}#${s.engineeringInterface.id}`,
      keywords: "task setup dev build test lint verify reset command interface Taskfile Make npm",
    });
  }
  if (s.autonomySecurity) {
    extras.push({
      title: s.autonomySecurity.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.autonomySecurity.principle,
      href: `${s.href}#${s.autonomySecurity.id}`,
      keywords: "permissions capabilities security least privilege secrets sandbox untrusted input policy",
    });
  }
  if (s.parallelExecution) {
    extras.push({
      title: s.parallelExecution.title,
      section: `${s.num} · ${s.title} · Optional`,
      excerpt: s.parallelExecution.principle,
      href: `${s.href}#${s.parallelExecution.id}`,
      keywords: "parallel orchestration multi-agent worktrees decomposition integration sequential",
    });
  }
  if (s.prEvidence) {
    extras.push({
      title: s.prEvidence.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.prEvidence.principle,
      href: `${s.href}#${s.prEvidence.id}`,
      keywords: "pull request PR evidence packet SHA merge decision exposure decision #142 b84c317 maintainability",
    });
  }
  if (s.orgLearning) {
    extras.push({
      title: s.orgLearning.title,
      section: `${s.num} · ${s.title}`,
      excerpt: s.orgLearning.principle,
      href: `${s.href}#${s.orgLearning.id}`,
      keywords: "organizational knowledge reflexive loop PR review feedback agent failures developer friction pruning",
    });
  }
  return extras;
};

const searchIndex = [
  {
    title: overview.title,
    section: "Framework",
    excerpt: overview.description,
    href: "",
    keywords: "overview operating model environment execution evolution closed loop feedback sdlc reflexive engineering",
  },
  {
    title: `Quick Start · ${overview.quickStart.title}`,
    section: "Overview · Quick Start",
    excerpt: overview.quickStart.intro,
    href: "#quick-start",
    keywords: overview.quickStart.items.map((i) => `${i.title} ${i.detail}`).join(" ") + " minimum viable checklist startup",
  },
  {
    title: overview.agreement.title,
    section: "Overview · Working agreement",
    excerpt: overview.agreement.intro,
    href: "#working-agreement",
    keywords: overview.agreement.questions.map(({ question, answer }) => `${question} ${answer}`).join(" "),
  },
  {
    title: overview.responsibilities.title,
    section: "Overview · Accountability",
    excerpt: overview.responsibilities.principle,
    href: "#responsibilities",
    keywords: "human agent responsibilities accountability delegation builder verifier domain owner release owner",
  },
  ...overview.inversions.map((inv) => ({
    title: inv.title,
    section: "Overview · What becomes more important",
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
    ...stageSearchExtras(s),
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
    keywords: "order cancellation fast lane documentation fix walkthrough example trace unit of work",
  },
  {
    title: walkthrough.unitOfWork.title,
    section: "End-to-End Walkthrough",
    excerpt: walkthrough.unitOfWork.intro,
    href: `${walkthrough.href}#${walkthrough.unitOfWork.id}`,
    keywords: "unit of work task lifecycle intent plan candidate verification merge release observe learning",
  },
  {
    title: walkthrough.artifacts.title,
    section: "End-to-End Walkthrough",
    excerpt: walkthrough.artifacts.intro,
    href: `${walkthrough.href}#${walkthrough.artifacts.id}`,
    keywords: "durable temporary artifacts ADR invariants contracts acceptance criteria reasoning evidence",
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
    keywords: "adoption sizing small team startup org anti-patterns failure modes pilot bootstrapping effectiveness",
  },
  {
    title: adoption.bootstrapping.title,
    section: "Adoption · Starting paths",
    excerpt: adoption.bootstrapping.principle,
    href: `${adoption.href}#${adoption.bootstrapping.id}`,
    keywords: "bootstrapping greenfield existing brownfield vertical slice minimum viable foundation",
  },
  {
    title: adoption.effectiveness.title,
    section: "Adoption · Optional diagnostics",
    excerpt: adoption.effectiveness.principle,
    href: `${adoption.href}#${adoption.effectiveness.id}`,
    keywords: "engineering effectiveness agent economics metrics human intervention first-pass rework review effort cost per verified change escaped defects",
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
  return `<button class="nav-backdrop" data-dismiss-menu aria-label="Close navigation" tabindex="-1" hidden></button>
  <aside class="sidebar" id="sidebar"><nav aria-label="Framework navigation">
    <div class="nav-group">
      <h2>Framework</h2>
      ${navLink(overview, current, base)}
      <a class="nav-link nav-link-compact" href="${base}#quick-start">${icon("compass", 15)}<span>Quick Start</span></a>
      <a class="nav-link nav-link-compact" href="${base}#responsibilities">${icon("check", 15)}<span>Human &amp; Agent Roles</span></a>
    </div>
    <div class="nav-group">
      <h2>The 5 stages</h2>
      ${stages.map((p) => navLink(p, current, base)).join("")}
    </div>
    <div class="nav-group">
      <h2>Practical guides</h2>
      ${navLink(walkthrough, current, base)}
      ${navLink(adoption, current, base)}
    </div>
    <div class="nav-group">
      <h2>Key topics</h2>
      ${keyTopicLinks.map((item) => `<a class="nav-link nav-link-compact" href="${base}${item.href}"><span>${escape(item.label)}</span></a>`).join("")}
    </div>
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

function principleQuote(text) {
  return `<blockquote class="principle-quote"><small>Core principle</small><p>${escape(text)}</p></blockquote>`;
}

function drawFigure(figure, base, id, headingTag = "h2") {
  const content = typeof figure.html === "function" ? figure.html(base) : figure.html;
  const body = figure.scrollable
    ? `<p class="dg-scroll-hint">Scroll sideways to view the full diagram.</p>
      <div class="dg-scroll" role="region" aria-labelledby="${id}-heading" tabindex="0">${content}</div>`
    : content;
  return `<figure class="engineering-figure" id="${id}" aria-labelledby="${id}-heading">
    <${headingTag} id="${id}-heading">${escape(figure.title)}</${headingTag}>
    <div class="figure-body">${body}</div>
    <figcaption>${escape(figure.caption)}</figcaption>
  </figure>`;
}

function renderCell(cell) {
  if (cell && typeof cell === "object" && "label" in cell) {
    const toneIcons = {
      allow: "check",
      policy: "compass",
      review: "verify",
      protected: "lock",
      deny: "block",
    };
    const tone = cell.tone || "policy";
    return `<span class="cap-badge cap-${tone}">${icon(toneIcons[tone] || "compass", 14)}<span>${escape(cell.label)}</span></span>`;
  }
  return escape(cell);
}

function renderTable(table) {
  if (!table) return "";
  return `<div class="table-wrap"><table class="manual-table">
    <caption>${escape(table.caption)}</caption>
    <thead><tr>${table.headers.map((h) => `<th scope="col">${escape(h)}</th>`).join("")}</tr></thead>
    <tbody>${table.rows.map((row) => `<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map((cell) => `<td>${renderCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>`;
}

function renderRepoDesign(rd) {
  return `<section class="prose-section" id="${rd.id}">
    <h2>${escape(rd.title)}</h2>
    ${principleQuote(rd.principle)}
    <p class="section-intro">${escape(rd.intro)}</p>
    <div class="repo-explorer">
      <div class="repo-bar">
        <span class="repo-bar-title">${icon("folder", 16)}<span>project/</span></span>
        <span class="repo-bar-note">Illustrative structure · Not a standard</span>
      </div>
      <div class="repo-tree-scroll" role="region" aria-label="Illustrative agent-ready repository structure" tabindex="0">
        <ul class="repo-tree-list">
          ${rd.tree.map((row) => `<li class="repo-tree-row repo-row-${row.kind}"><code class="repo-path">${escape(row.path)}</code><span class="repo-note"># ${escape(row.note)}</span></li>`).join("")}
        </ul>
      </div>
      <p class="repo-disclaimer">${escape(rd.disclaimer)}</p>
    </div>
    <div class="repo-minimal">
      <h3>${escape(rd.minimalTitle)}</h3>
      <p>${escape(rd.minimalIntro)}</p>
      ${specimen(rd.minimalTree, "Compact starter repository example")}
    </div>
    <div class="prop-grid">
      ${rd.properties.map((p) => `<div class="prop-card"><strong>${escape(p.label)}</strong><span>${escape(p.text)}</span></div>`).join("")}
    </div>
  </section>`;
}

function renderContextArchitecture(ca, base) {
  return `<section class="prose-section" id="${ca.id}">
    <h2>${escape(ca.title)}</h2>
    ${principleQuote(ca.principle)}
    <p class="section-intro">${escape(ca.intro)}</p>
    ${drawFigure(stageFigures[ca.figure], base, "context-routing-diagram", "h3")}
    <ul class="compact-list">
      ${ca.principles.map((item) => `<li>${escape(item)}</li>`).join("")}
    </ul>
    <div class="sub-specimen-box">
      <div class="sub-specimen-head">
        <h3>${escape(ca.exampleTitle)}</h3>
        <span class="sub-specimen-tag">${escape(ca.exampleLabel)}</span>
      </div>
      ${specimen(ca.exampleCode, ca.exampleTitle)}
    </div>
  </section>`;
}

function renderLocalReasoning(lr, base) {
  return `<section class="prose-section" id="${lr.id}">
    <h2>${escape(lr.title)}</h2>
    ${principleQuote(lr.principle)}
    <p class="section-intro">${escape(lr.intro)}</p>
    ${drawFigure(stageFigures[lr.figure], base, "local-reasoning-diagram", "h3")}
    ${renderTable(lr.table)}
    <p class="callout-note">${escape(lr.exampleNote)}</p>
  </section>`;
}

function renderEngineeringInterface(ei) {
  return `<section class="prose-section" id="${ei.id}">
    <h2>${escape(ei.title)}</h2>
    ${principleQuote(ei.principle)}
    <p class="section-intro">${escape(ei.intro)}</p>
    <div class="cmd-reference">
      <div class="cmd-bar">${icon("terminal", 15)}<span>${escape(ei.commandsLabel)}</span></div>
      <div class="cmd-scroll" role="region" aria-label="Illustrative standard engineering command interface" tabindex="0">
        <ul class="cmd-list">
          ${ei.commands.map((c) => `<li><code>${escape(c.cmd)}</code><span>${escape(c.desc)}</span></li>`).join("")}
        </ul>
      </div>
    </div>
    <ul class="compact-list">
      ${ei.notes.map((n) => `<li>${escape(n)}</li>`).join("")}
    </ul>
  </section>`;
}

function renderAutonomySecurity(as, base) {
  return `<section class="prose-section" id="${as.id}">
    <h2>${escape(as.title)}</h2>
    ${principleQuote(as.principle)}
    <p class="section-intro">${escape(as.intro)}</p>
    ${renderTable(as.table)}
    <div class="guardrail-grid">
      ${as.guardrails.map((g) => `<div class="guardrail-card"><h3>${escape(g.title)}</h3><p>${escape(g.text)}</p></div>`).join("")}
    </div>
    <div class="inline-link-row">
      <a href="${base}${as.link.href}">${escape(as.link.text)} ${icon("chevron", 14)}</a>
    </div>
  </section>`;
}

function renderParallelExecution(pe, base) {
  return `<section class="prose-section" id="${pe.id}">
    <div class="optional-badge">${escape(pe.badge)}</div>
    <h2>${escape(pe.title)}</h2>
    ${principleQuote(pe.principle)}
    <p class="section-intro">${escape(pe.intro)}</p>
    ${drawFigure(stageFigures[pe.figure], base, "parallel-execution-diagram", "h3")}
    <ul class="compact-list">
      ${pe.notes.map((n) => `<li>${escape(n)}</li>`).join("")}
    </ul>
  </section>`;
}

function renderPrEvidence(pe, base) {
  const { pr } = pe;
  const decIcons = { info: "compass", pass: "check", pending: "clock" };
  return `<section class="prose-section" id="${pe.id}">
    <h2>${escape(pe.title)}</h2>
    ${principleQuote(pe.principle)}
    <p class="section-intro">${escape(pe.intro)}</p>
    <div class="pr-packet" role="region" aria-label="Illustrative pull request evidence packet">
      <div class="pr-sample-banner">
        <span>${escape(pe.sampleNote)}</span>
        <span>Revision-bound · Decisions separated</span>
      </div>
      <div class="pr-header">
        <div class="pr-title-row">
          ${icon("branch", 18)}
          <h3>${escape(pr.title)}</h3>
          <span class="pr-num">${escape(pr.number)}</span>
        </div>
        <div class="pr-meta-row">
          <span class="pr-pill">${escape(pr.branch)}</span>
          <span class="pr-pill">SHA ${escape(pr.sha)} (illustrative)</span>
          <span class="pr-pill pr-pill-risk">${icon("warning", 14)}<span>${escape(pr.riskLevel)}: ${escape(pr.riskDetail)}</span></span>
        </div>
      </div>
      <div class="pr-body">
        <div class="pr-col">
          <h4>Original intent</h4>
          <p class="pr-intent-text">${escape(pr.intent)}</p>
          <div class="pr-sub-block">
            <h4>Key technical decisions</h4>
            <ul class="pr-decisions-list">
              ${pr.keyDecisions.map((d) => `<li>${escape(d)}</li>`).join("")}
            </ul>
          </div>
          <dl class="pr-kv">
            <div><dt>Accountable owners</dt><dd>${escape(pr.owners)}</dd></div>
            <div><dt>Release strategy</dt><dd>${escape(pr.releaseStrategy)}</dd></div>
          </dl>
        </div>
        <div class="pr-col">
          <h4>Verification evidence · SHA ${escape(pr.sha)}</h4>
          <ul class="pr-checks">
            ${pr.checks.map((ch) => `<li class="pr-check-row">
              <div class="pr-check-info">
                <strong>${escape(ch.name)}</strong>
                <span>${escape(ch.detail)}</span>
              </div>
              <span class="pr-status pr-status-${ch.status}">${icon(ch.status === "passed" ? "check" : "clock", 13)}<span>${ch.status === "passed" ? "Passed" : "Pending"}</span></span>
            </li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="pr-decision-strip">
        ${pr.decisions.map((d) => `<div class="pr-dec-card pr-dec-${d.tone}">
          <span class="pr-dec-kicker">${escape(d.stage)}</span>
          <div class="pr-dec-state">${icon(decIcons[d.tone] || "compass", 15)}<span>${escape(d.state)}</span></div>
          <p>${escape(d.detail)}</p>
        </div>`).join("")}
      </div>
    </div>
    <h3 style="margin-top:22px">${escape(pe.qualitiesTitle)}</h3>
    <ul class="compact-list">
      ${pe.qualities.map((q) => `<li>${escape(q)}</li>`).join("")}
    </ul>
    <div class="inline-link-row">
      <a href="${base}${pe.walkthroughLink.href}">${escape(pe.walkthroughLink.text)} ${icon("chevron", 14)}</a>
    </div>
  </section>`;
}

function renderOrgLearning(ol, base) {
  return `<section class="prose-section" id="${ol.id}">
    <h2>${escape(ol.title)}</h2>
    ${principleQuote(ol.principle)}
    <p class="section-intro">${escape(ol.intro)}</p>
    ${drawFigure(stageFigures[ol.figure], base, "org-learning-diagram", "h3")}
    ${renderTable(ol.table)}
    <p class="callout-note">${escape(ol.discipline)}</p>
    <div class="inline-link-row">
      ${ol.links.map((l) => `<a href="${base}${l.href}">${escape(l.text)} ${icon("chevron", 14)}</a>`).join("")}
    </div>
  </section>`;
}

function overviewBody(base) {
  return `<header class="article-heading">
    <h1>${escape(overview.title)}</h1>
    <p class="lede">${escape(overview.lede)}</p>
  </header>

  <section class="triad-grid" aria-label="Three engineering concerns">
    ${overview.threeQuestions.map((q) => `<div class="triad-card">
      <div class="triad-head"><span class="triad-num">${q.num}</span><span class="triad-label">${escape(q.label)}</span></div>
      <h2>${escape(q.question)}</h2>
      <p>${escape(q.summary)}</p>
      <a href="${base}${q.href}">${escape(q.linkText)} ${icon("chevron", 14)}</a>
    </div>`).join("")}
  </section>

  <nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    <a href="#lifecycle-map">Lifecycle map</a>
    <a href="#quick-start">Quick Start</a>
    <a href="#working-agreement">Working agreement</a>
    <a href="#inversions">What matters more</a>
    <a href="#stages">Five stages</a>
    <a href="#responsibilities">Responsibilities</a>
    <a href="#pillars">Operating properties</a>
    <a href="#references">Further reading</a>
  </nav>

  ${renderSystemMap(base, false)}

  <section class="quickstart-box" id="quick-start" aria-labelledby="quick-start-heading">
    <div class="example-label">${icon("compass", 16)}Minimum viable framework <span>/</span> Quick Start</div>
    <h2 id="quick-start-heading">${escape(overview.quickStart.title)}</h2>
    <p class="section-intro" style="margin-bottom:0">${escape(overview.quickStart.intro)}</p>
    <ol class="qs-list">
      ${overview.quickStart.items.map((item) => `<li class="qs-item">
        <label class="qs-check">
          <input type="checkbox" aria-label="Mark practice ${item.num} complete">
          <span class="qs-num">${item.num}</span>
          <span class="qs-body">
            <strong>${escape(item.title)}</strong>
            <span>${escape(item.detail)}</span>
          </span>
        </label>
        <a class="qs-link" href="${item.href.startsWith("#") ? item.href : `${base}${item.href}`}">${escape(item.linkLabel)} →</a>
      </li>`).join("")}
    </ol>
    <div class="qs-footer">
      <p>${escape(overview.quickStart.scalingNote)}</p>
      <div class="qs-agnostic">${icon("check", 15)}<span>${escape(overview.quickStart.callout)}</span></div>
    </div>
  </section>

  <section class="prose-section" id="working-agreement">
    <h2>${escape(overview.agreement.title)}</h2>
    <p class="section-intro">${escape(overview.agreement.intro)}</p>
    <dl class="decision-list">
      ${overview.agreement.questions.map(({ question, answer }) => `<div><dt>${escape(question)}</dt><dd>${escape(answer)}</dd></div>`).join("")}
    </dl>
    <p class="next-cta">The lifecycle is reflexive because evidence updates the engineering environment for future work. When a delayed refund confirmation opened a redundant review task, the team updated the behavior it expected and the checks that verified it. <a href="${base}walkthrough/#step-evolve">See the production decision</a>.</p>
  </section>

  <section class="prose-section" id="inversions">
    <div class="section-heading">
      <h2>What becomes more important with agents</h2>
    </div>
    <p class="section-intro">Modularity, contract testing, CI/CD, and production feedback are established engineering disciplines—not new inventions. Agents increase their importance because code generation scales rapidly while verification, reasoning, and accountability remain scarce.</p>
    <div class="inversion-grid">
      ${overview.inversions.map((inv) => `<article class="inversion-card">
        <div class="inv-head"><span class="inv-num">${inv.num}</span><h3>${escape(inv.title)}</h3></div>
        <div class="inv-compare">
          <div class="inv-old"><small>Established practice</small><p>${escape(inv.from)}</p></div>
          <div class="inv-new"><small>With agents in the loop</small><p>${escape(inv.to)}</p></div>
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

  <section class="prose-section" id="responsibilities">
    <h2>${escape(overview.responsibilities.title)}</h2>
    ${principleQuote(overview.responsibilities.principle)}
    <p class="section-intro">${escape(overview.responsibilities.intro)}</p>
    ${renderTable({
      caption: overview.responsibilities.caption,
      headers: overview.responsibilities.headers,
      rows: overview.responsibilities.rows,
    })}
  </section>

  <section class="prose-section" id="pillars">
    <h2>Operating properties</h2>
    <p class="section-intro">Every stage in Reflexive Engineering builds on four operating properties.</p>
    <div class="pillar-grid">
      ${overview.pillars.map((p) => `<div class="pillar-card"><h3>${escape(p.label)}</h3><p>${escape(p.text)}</p></div>`).join("")}
    </div>
    <p class="next-cta">Ready to apply this to a new or existing codebase? See <a href="${base}adoption/#bootstrapping">Project Bootstrapping &amp; Adoption</a>, or trace a full change in <a href="${base}walkthrough/">End-to-End Walkthrough</a>.</p>
  </section>

  <section class="prose-section" id="references">
    <h2>Further reading</h2>
    ${overview.references.map(({ author, title, url }) => `<p>${escape(author)} · <a href="${escape(url)}">${escape(title)}</a></p>`).join("")}
  </section>

  <dialog class="map-dialog" id="map-dialog" aria-label="Expanded Reflexive Engineering lifecycle diagram">
    <button class="map-close icon-button" type="button" data-close-map aria-label="Close expanded diagram">${icon("close")}</button>
    ${renderSystemMap(base, true)}
  </dialog>
  ${pager(null, stages[0], base)}`;
}

function stageToc(s) {
  const links = [
    ["#shift", "What matters more"],
    ["#diagram", "Diagram"],
  ];
  if (s.repoDesign) links.push([`#${s.repoDesign.id}`, "Agent-ready repo"]);
  if (s.contextArchitecture) links.push([`#${s.contextArchitecture.id}`, "Context architecture"]);
  if (s.localReasoning) links.push([`#${s.localReasoning.id}`, "Local reasoning"]);
  if (s.engineeringInterface) links.push([`#${s.engineeringInterface.id}`, "Engineering interface"]);
  links.push(["#mechanics", "Core mechanics"]);
  if (s.autonomySecurity) links.push([`#${s.autonomySecurity.id}`, "Autonomy & security"]);
  if (s.parallelExecution) links.push([`#${s.parallelExecution.id}`, "Parallel execution"]);
  if (s.prEvidence) links.push([`#${s.prEvidence.id}`, "PR evidence packet"]);
  if (s.secondaryFigure) links.push(["#governance", "Risk matrix"]);
  if (s.orgLearning) links.push([`#${s.orgLearning.id}`, "Organizational learning"]);
  links.push(["#example", "Example"]);
  links.push(["#failures", "Failure modes"]);
  links.push(["#exit", "Exit signal"]);
  return `<nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    ${links.map(([href, label]) => `<a href="${href}">${escape(label)}</a>`).join("")}
  </nav>`;
}

function stageBody(s, base) {
  const prev = s.index === 0 ? overview : stages[s.index - 1];
  const next = s.index === stages.length - 1 ? walkthrough : stages[s.index + 1];
  return `<header class="article-heading detail-heading">
    <div class="stage-kicker">${icon(s.id, 17)} Stage ${s.num} <span>/</span> 05 <span class="kicker-sep">·</span> <em>${escape(s.loopTag)}</em></div>
    <h1>${escape(s.title)}</h1>
    <p class="lede">${escape(s.lede)}</p>
  </header>

  ${stageToc(s)}

  <section class="shift-box" id="shift" aria-labelledby="shift-heading">
    <h2 id="shift-heading">What becomes more important</h2>
    <div class="shift-cols">
      <div><small>Conventional assumption</small><p>${escape(s.shift.oldWay)}</p></div>
      <div><small>With agents in the loop</small><p>${escape(s.shift.newFundamental)}</p></div>
    </div>
  </section>

  ${drawFigure(stageFigures[s.figure], base, "diagram")}

  ${s.repoDesign ? renderRepoDesign(s.repoDesign) : ""}
  ${s.contextArchitecture ? renderContextArchitecture(s.contextArchitecture, base) : ""}
  ${s.localReasoning ? renderLocalReasoning(s.localReasoning, base) : ""}
  ${s.engineeringInterface ? renderEngineeringInterface(s.engineeringInterface) : ""}

  <section class="prose-section" id="mechanics">
    <h2>Core mechanics</h2>
    <ol class="practice-steps">
      ${s.mechanics.map((m) => `<li class="practice-item" id="${m.id}">
        <h3>${escape(m.title)}</h3>
        <p>${escape(m.text)}</p>
        ${m.link ? `<a class="item-inline-link" href="${base}${m.link.href}">${escape(m.link.text)} ${icon("chevron", 14)}</a>` : ""}
      </li>`).join("")}
    </ol>
    ${renderTable(s.table)}
  </section>

  ${s.autonomySecurity ? renderAutonomySecurity(s.autonomySecurity, base) : ""}
  ${s.parallelExecution ? renderParallelExecution(s.parallelExecution, base) : ""}
  ${s.prEvidence ? renderPrEvidence(s.prEvidence, base) : ""}
  ${s.secondaryFigure ? drawFigure(stageFigures[s.secondaryFigure], base, "governance") : ""}
  ${s.orgLearning ? renderOrgLearning(s.orgLearning, base) : ""}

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
    <div>
      <h2>Exit signal</h2>
      <p>${escape(s.exit)}</p>
      ${s.exitLink ? `<p style="margin-top:8px"><a href="${base}${s.exitLink.href}">${escape(s.exitLink.text)} →</a></p>` : ""}
    </div>
  </section>

  ${pager(prev, next, base)}`;
}

function walkthroughBody(base) {
  return `<header class="article-heading">
    <h1>${escape(walkthrough.title)}</h1>
    <p class="lede">${escape(walkthrough.lede)}</p>
  </header>

  <nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    <a href="#fast-lane">Low-risk path</a>
    <a href="#${walkthrough.unitOfWork.id}">Unit of work</a>
    <a href="#${walkthrough.artifacts.id}">Artifacts &amp; memory</a>
    <a href="#order-cancellation">Order cancellation trace</a>
  </nav>

  <section class="fast-lane" id="fast-lane">
    <div class="example-label">${icon("verify", 16)}Low-risk path</div>
    <h2>${escape(walkthrough.fastLane.title)}</h2>
    <p>${escape(walkthrough.fastLane.summary)}</p>
    <ol class="fast-steps">
      ${walkthrough.fastLane.steps.map((st) => `<li><strong>${escape(st.label)}</strong><span>${escape(st.text)}</span></li>`).join("")}
    </ol>
  </section>

  <section class="prose-section" id="${walkthrough.unitOfWork.id}">
    <h2>${escape(walkthrough.unitOfWork.title)}</h2>
    <p class="section-intro">${escape(walkthrough.unitOfWork.intro)}</p>
    ${drawFigure(stageFigures[walkthrough.unitOfWork.figure], base, "task-lifecycle-diagram", "h3")}
  </section>

  <section class="prose-section" id="${walkthrough.artifacts.id}">
    <h2>${escape(walkthrough.artifacts.title)}</h2>
    <p class="section-intro">${escape(walkthrough.artifacts.intro)}</p>
    ${renderTable(walkthrough.artifacts.table)}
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
        ${step.link ? `<a class="item-inline-link" href="${base}${step.link.href}">${escape(step.link.text)} ${icon("chevron", 14)}</a>` : ""}
        ${specimen(step.artifact, `${step.stage} record`)}
      </article>`).join("")}
    </div>
  </section>

  ${pager(stages.at(-1), adoption, base)}`;
}

function adoptionBody(base) {
  const b = adoption.bootstrapping;
  const eff = adoption.effectiveness;
  return `<header class="article-heading">
    <h1>${escape(adoption.title)}</h1>
    <p class="lede">${escape(adoption.lede)}</p>
  </header>

  <nav class="local-contents" aria-label="On this page">
    <span>On this page</span>
    <a href="#${b.id}">Bootstrapping</a>
    <a href="#sizing">Right-sizing</a>
    <a href="#antipatterns">Six anti-patterns</a>
    <a href="#${eff.id}">Effectiveness &amp; economics</a>
    <a href="#pilot">Try one change</a>
  </nav>

  <section class="prose-section" id="${b.id}">
    <h2>${escape(b.title)}</h2>
    ${principleQuote(b.principle)}
    <p class="section-intro">${escape(b.intro)}</p>
    <div class="boot-grid">
      ${b.paths.map((p) => `<article class="boot-card">
        <div class="boot-head">
          <h3>${escape(p.label)}</h3>
          <p>${escape(p.subtitle)}</p>
        </div>
        <ol class="boot-steps">
          ${p.steps.map((step, i) => `<li><span class="boot-num">0${i + 1}</span><span>${escape(step)}</span></li>`).join("")}
        </ol>
        <div class="boot-foot">${escape(p.minimumNote)}</div>
      </article>`).join("")}
    </div>
    <div class="inline-link-row">
      ${b.links.map((l) => `<a href="${base}${l.href}">${escape(l.text)} ${icon("chevron", 14)}</a>`).join("")}
    </div>
  </section>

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
          <div><dt>Reflexive fix</dt><dd>${escape(ap.fix)}</dd></div>
        </dl>
      </article>`).join("")}
    </div>
  </section>

  <section class="prose-section" id="${eff.id}">
    <div class="optional-badge">${escape(eff.badge)}</div>
    <h2>${escape(eff.title)}</h2>
    ${principleQuote(eff.principle)}
    <p class="section-intro">${escape(eff.intro)}</p>
    <p class="callout-note">${escape(eff.exampleCallout)}</p>
    ${renderTable(eff.table)}
    <p class="callout-note">${escape(eff.guardrails)}</p>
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
  const canonicalUrl = `${SITE_URL}${page.href}`;
  return `<!doctype html>
<html lang="en" data-base="${base}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(page.description)}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:site_name" content="${escape(BRAND)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${canonicalUrl}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${base}assets/mark.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js');try{const t=localStorage.getItem('reflexive-theme')||localStorage.getItem('${THEME_KEY}');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.dataset.theme='dark';}catch{}</script>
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
