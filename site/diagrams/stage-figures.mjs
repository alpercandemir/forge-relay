// Precision vector SVG architectural diagrams for stages 01–05 + interactive risk matrix.

const foundationFigure = {
  title: "Durable substrate vs. disposable implementation",
  caption: "Keep permanent engineering investment below the enforcement line. Implementation code above the line can be rewritten or regenerated safely when boundaries and checks hold.",
  html: `<svg class="dg-svg" viewBox="0 0 860 300" role="img" aria-labelledby="dg-f1-t dg-f1-d">
    <title id="dg-f1-t">Durable substrate vs disposable implementation layers</title>
    <desc id="dg-f1-d">Disposable implementation code sits above a deterministic enforcement boundary; durable boundaries, contracts, invariants, and the local harness form the human-owned substrate underneath.</desc>
    <defs>
      <marker id="dg-f1-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L7.5 5L1.5 8" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>

    <!-- Disposable top band -->
    <rect class="dg-zone-dashed" x="16" y="14" width="828" height="92" rx="7"/>
    <text class="dg-kicker dg-k-muted" x="32" y="35">DISPOSABLE LAYER · IMPLEMENTATION CODE</text>
    <text class="dg-note" x="828" y="35" text-anchor="end">Cheap to replace or regenerate</text>

    <g class="dg-box-soft">
      <rect x="32" y="48" width="218" height="44" rx="5"/>
      <text class="dg-b-title" x="46" y="67">Handlers &amp; UI logic</text>
      <text class="dg-b-sub" x="46" y="83">Feature code, views, workflows</text>

      <rect x="268" y="48" width="218" height="44" rx="5"/>
      <text class="dg-b-title" x="282" y="67">Adapters &amp; glue</text>
      <text class="dg-b-sub" x="282" y="83">Serialization, retries, wrappers</text>

      <rect x="504" y="48" width="218" height="44" rx="5"/>
      <text class="dg-b-title" x="518" y="67">Draft attempts</text>
      <text class="dg-b-sub" x="518" y="83">Discarded when design drifts</text>
    </g>

    <!-- Regenerate circular arrow -->
    <path class="dg-arc-muted" d="M 796 58 A 19 19 0 1 1 764 58" marker-end="url(#dg-f1-arr)"/>
    <text class="dg-mono-sm" x="780" y="96" text-anchor="middle">Regenerate</text>

    <!-- Enforcement wall -->
    <rect class="dg-wall-bar" x="16" y="128" width="828" height="36" rx="5"/>
    <text class="dg-wall-text" x="430" y="150" text-anchor="middle">ENFORCED BOUNDARY · TYPES · PERMISSIONS · ARCHITECTURE &amp; CONTRACT TESTS · PROTECTED CI</text>

    <!-- Durable bottom substrate -->
    <rect class="dg-zone-solid" x="16" y="186" width="828" height="100" rx="7"/>
    <text class="dg-kicker dg-k-accent" x="32" y="208">DURABLE SUBSTRATE · HUMAN-OWNED IN VERSION CONTROL</text>
    <text class="dg-note" x="828" y="208" text-anchor="end">Survives full code rewrites</text>

    <g class="dg-box-firm">
      <rect x="32" y="222" width="186" height="50" rx="5"/>
      <text class="dg-b-title" x="45" y="243">Ownership</text>
      <text class="dg-b-sub" x="45" y="260">Who writes each record</text>

      <rect x="234" y="222" width="186" height="50" rx="5"/>
      <text class="dg-b-title" x="247" y="243">Contracts</text>
      <text class="dg-b-sub" x="247" y="260">Schemas &amp; interfaces</text>

      <rect x="436" y="222" width="186" height="50" rx="5"/>
      <text class="dg-b-title" x="449" y="243">Invariants</text>
      <text class="dg-b-sub" x="449" y="260">Rules that never break</text>

      <rect x="638" y="222" width="190" height="50" rx="5"/>
      <text class="dg-b-title" x="651" y="243">Local Harness</text>
      <text class="dg-b-sub" x="651" y="260">Fixtures &amp; fast checks</text>
    </g>
  </svg>`,
};

const intentFigure = {
  title: "One intent, separate build and verification paths",
  caption: "Builders and verifiers start from the same observable outcomes, initial risk tier, and owners. A frozen interface contract allows the builders to work in parallel.",
  html: `<svg class="dg-svg" viewBox="0 0 860 286" role="img" aria-labelledby="dg-f2-t dg-f2-d">
    <title id="dg-f2-t">Upstream intent feeding parallel builders and independent verifier</title>
    <desc id="dg-f2-d">An upstream intent contract splits into two isolated paths: an upper parallel builder lane coordinated by a frozen interface contract, and a lower independent verifier lane that evaluates the candidate diff directly against the original intent.</desc>
    <defs>
      <marker id="dg-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="dg-f2-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>

    <!-- Left Upstream Intent Contract -->
    <rect class="dg-box-accent" x="16" y="42" width="206" height="202" rx="6"/>
    <text class="dg-kicker dg-k-accent" x="30" y="66">UPSTREAM INTENT</text>
    <text class="dg-b-sub" x="30" y="83">Settled before coding</text>
    <line class="dg-hair" x1="30" y1="96" x2="208" y2="96"/>
    <text class="dg-b-title" x="30" y="118">Observable states</text>
    <line class="dg-hair" x1="30" y1="130" x2="208" y2="130"/>
    <text class="dg-b-title" x="30" y="152">Ordering &amp; edge cases</text>
    <line class="dg-hair" x1="30" y1="164" x2="208" y2="164"/>
    <text class="dg-b-title" x="30" y="186">System invariants</text>
    <line class="dg-hair" x1="30" y1="198" x2="208" y2="198"/>
    <text class="dg-b-title" x="30" y="218">Non-goals, risk &amp; owners</text>

    <!-- Isolation divider between upper and lower lanes -->
    <line class="dg-sep-dashed" x1="276" y1="152" x2="844" y2="152"/>
    <rect class="dg-pill-bg" x="492" y="141" width="140" height="22" rx="4"/>
    <text class="dg-mono-sm" x="562" y="155" text-anchor="middle">SEPARATE SESSIONS</text>

    <!-- Fork wires from Upstream Intent -->
    <path class="dg-wire" d="M 222 142 H 248 Q 258 142 258 132 V 86 Q 258 76 268 76 H 286" marker-end="url(#dg-f2-arr)"/>
    <path class="dg-wire-accent" d="M 222 142 H 248 Q 258 142 258 152 V 208 Q 258 218 268 218 H 474" marker-end="url(#dg-f2-acc)"/>

    <!-- Upper lane: Parallel Builders -->
    <text class="dg-kicker dg-k-muted" x="290" y="24">PARALLEL EXECUTION PATH</text>
    <g class="dg-box-firm">
      <rect x="290" y="50" width="136" height="52" rx="5"/>
      <text class="dg-b-title" x="358" y="73" text-anchor="middle">Shared Contract</text>
      <text class="dg-b-sub" x="358" y="90" text-anchor="middle">Frozen sample payload</text>
    </g>

    <path class="dg-wire" d="M 426 76 H 448 Q 454 76 454 70 V 58 Q 454 52 460 52 H 474" marker-end="url(#dg-f2-arr)"/>
    <path class="dg-wire" d="M 426 76 H 448 Q 454 76 454 82 V 96 Q 454 102 460 102 H 474" marker-end="url(#dg-f2-arr)"/>

    <g class="dg-box-soft">
      <rect x="478" y="34" width="168" height="36" rx="5"/>
      <text class="dg-b-title" x="562" y="56" text-anchor="middle">Builder A · Producer</text>

      <rect x="478" y="84" width="168" height="36" rx="5"/>
      <text class="dg-b-title" x="562" y="106" text-anchor="middle">Builder B · Consumer</text>
    </g>

    <path class="dg-wire" d="M 646 52 H 666 Q 672 52 672 58 V 70 Q 672 76 678 76 H 696" marker-end="url(#dg-f2-arr)"/>
    <path class="dg-wire" d="M 646 102 H 666 Q 672 102 672 96 V 82 Q 672 76 678 76 H 696"/>

    <g class="dg-box-firm">
      <rect x="700" y="50" width="142" height="52" rx="5"/>
      <text class="dg-b-title" x="771" y="73" text-anchor="middle">Candidate Diff</text>
      <text class="dg-b-sub" x="771" y="90" text-anchor="middle">Untrusted output</text>
    </g>

    <!-- The verifier receives the candidate diff alongside the original intent -->
    <path class="dg-wire" d="M 771 102 V 166 Q 771 174 763 174 H 570 Q 562 174 562 182 V 188" marker-end="url(#dg-f2-arr)"/>

    <!-- Lower lane: Independent Verifier -->
    <text class="dg-kicker dg-k-accent" x="290" y="206">INDEPENDENT VERIFICATION</text>
    <rect class="dg-box-accent" x="478" y="192" width="168" height="52" rx="5"/>
    <text class="dg-b-title" x="562" y="215" text-anchor="middle">Fresh Verifier</text>
    <text class="dg-b-sub" x="562" y="232" text-anchor="middle">Checks diff against intent</text>

    <line class="dg-wire-accent" x1="646" y1="218" x2="696" y2="218" marker-end="url(#dg-f2-acc)"/>

    <g class="dg-box-firm">
      <rect x="700" y="192" width="142" height="52" rx="5"/>
      <text class="dg-b-title" x="771" y="215" text-anchor="middle">Intent Verdict</text>
      <text class="dg-b-sub" x="771" y="232" text-anchor="middle">Pass, fail, or gap</text>
    </g>
  </svg>`,
};

const executeFigure = {
  title: "The bounded inner execution loop",
  caption: "Execution runs inside a finite retry budget against local deterministic checks. When retries start tangling, discarding the diff and regenerating beats stacking workarounds.",
  html: `<svg class="dg-svg" viewBox="0 0 860 284" role="img" aria-labelledby="dg-f3-t dg-f3-d">
    <title id="dg-f3-t">Bounded inner execution loop with three explicit exits</title>
    <desc id="dg-f3-d">A builder reads context and plans, implements a scoped edit, runs the local harness, and checks pass criteria. Passing hands off to Stage 04; localized failures refine within budget; messy retries discard and regenerate; exhausted budgets stop and escalate.</desc>
    <defs>
      <marker id="dg-f3-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="dg-f3-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="dg-f3-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-amber)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="dg-f3-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-green)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="dg-f3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-red)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>

    <!-- Upper Regenerate arc -->
    <text class="dg-kicker dg-k-accent" x="332" y="25" text-anchor="middle">MESSY RETRIES → DISCARD DIFF · TIGHTEN SPEC · REGENERATE</text>
    <path class="dg-wire-accent dg-dash" d="M 576 92 V 48 Q 576 38 566 38 H 98 Q 88 38 88 48 V 95" marker-end="url(#dg-f3-acc)"/>

    <!-- Main steps -->
    <g class="dg-box-firm">
      <rect x="18" y="99" width="140" height="58" rx="6"/>
      <text class="dg-s-num" x="31" y="120">1</text>
      <text class="dg-b-title" x="45" y="120">Read &amp; Plan</text>
      <text class="dg-b-sub" x="31" y="141">Context, intent, bounds</text>

      <rect x="188" y="99" width="136" height="58" rx="6"/>
      <text class="dg-s-num" x="201" y="120">2</text>
      <text class="dg-b-title" x="215" y="120">Implement</text>
      <text class="dg-b-sub" x="201" y="141">Small scoped patch</text>

      <rect x="354" y="99" width="146" height="58" rx="6"/>
      <text class="dg-s-num" x="367" y="120">3</text>
      <text class="dg-b-title" x="381" y="120">Local Harness</text>
      <text class="dg-b-sub" x="367" y="141">Run checks &amp; state</text>
    </g>

    <line class="dg-wire" x1="158" y1="128" x2="184" y2="128" marker-end="url(#dg-f3-fwd)"/>
    <line class="dg-wire" x1="324" y1="128" x2="350" y2="128" marker-end="url(#dg-f3-fwd)"/>
    <line class="dg-wire" x1="500" y1="128" x2="536" y2="128" marker-end="url(#dg-f3-fwd)"/>

    <!-- Decision diamond -->
    <polygon class="dg-diamond" points="576,92 612,128 576,164 540,128"/>
    <text class="dg-b-title" x="576" y="132" text-anchor="middle">Pass?</text>

    <!-- Pass exit (green) -->
    <line class="dg-wire-green" x1="612" y1="128" x2="674" y2="128" marker-end="url(#dg-f3-grn)"/>
    <text class="dg-mono-sm dg-k-green" x="643" y="119" text-anchor="middle">Yes</text>
    <g class="dg-box-green">
      <rect x="678" y="99" width="164" height="58" rx="6"/>
      <text class="dg-b-title" x="692" y="123">Stage 04 · Verify</text>
      <text class="dg-b-sub" x="692" y="141">Candidate + local trace</text>
    </g>

    <!-- Refine loop (amber) -->
    <path class="dg-wire-amber" d="M 576 164 V 214 Q 576 224 566 224 H 266 Q 256 224 256 214 V 161" marker-end="url(#dg-f3-amb)"/>
    <text class="dg-kicker dg-k-amber" x="416" y="246" text-anchor="middle">REFINE · BUDGET LEFT · NEVER WEAKEN ASSERTIONS</text>

    <!-- Hard stop exit (red) -->
    <path class="dg-wire-red" d="M 576 196 Q 576 224 600 224 H 674" marker-end="url(#dg-f3-red)"/>
    <circle cx="576" cy="200" r="3" fill="var(--d-red)"/>
    <g class="dg-box-red">
      <rect x="678" y="195" width="164" height="58" rx="6"/>
      <text class="dg-b-title" x="692" y="219">Stop &amp; Escalate</text>
      <text class="dg-b-sub" x="692" y="237">Budget out or ambiguity</text>
    </g>
  </svg>`,
};

const verifyTrustFigure = {
  title: "Untrusted producer vs. trusted verification boundary",
  caption: "Verification runs across a hard trust wall against protected specs and policies on main. Every finding binds to the exact commit SHA and resets whenever new code arrives.",
  html: `<svg class="dg-svg" viewBox="0 0 860 326" role="img" aria-labelledby="dg-f4-t dg-f4-d">
    <title id="dg-f4-t">Untrusted producer separated from three trusted verification layers</title>
    <desc id="dg-f4-d">The coding session submits commit a61e0d2 to protected verification. The evidence register for that commit shows a failed race check that blocks merge.</desc>
    <defs>
      <marker id="dg-f4-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>

    <!-- Left Untrusted Zone -->
    <rect class="dg-zone-dashed" x="16" y="16" width="212" height="200" rx="7"/>
    <text class="dg-kicker dg-k-amber" x="30" y="39">UNTRUSTED ZONE</text>
    <text class="dg-b-sub" x="30" y="55">Read-only to policy &amp; specs</text>

    <g class="dg-box-soft">
      <rect x="30" y="72" width="184" height="46" rx="5"/>
      <text class="dg-b-title" x="44" y="92">Coding session</text>
      <text class="dg-b-sub" x="44" y="108">Agent or human branch</text>

      <rect x="30" y="132" width="184" height="46" rx="5"/>
      <text class="dg-b-title" x="44" y="152">Self-authored tests</text>
      <text class="dg-b-sub" x="44" y="168">Useful signal, not proof</text>
    </g>
    <text class="dg-mono-sm" x="30" y="201">Candidate: sha a61e0d2</text>

    <!-- Vertical Trust Wall -->
    <line class="dg-trust-line" x1="274" y1="12" x2="274" y2="220"/>
    <rect class="dg-wall-pill" x="241" y="99" width="66" height="24" rx="4"/>
    <text class="dg-wall-pill-t" x="274" y="115" text-anchor="middle">TRUST WALL</text>

    <!-- Candidate arrow crossing wall -->
    <path class="dg-wire-accent" d="M 228 111 H 240 M 308 111 H 322" marker-end="url(#dg-f4-acc)"/>

    <!-- Right Trusted Zone -->
    <rect class="dg-zone-solid" x="326" y="16" width="518" height="200" rx="7"/>
    <text class="dg-kicker dg-k-accent" x="342" y="39">TRUSTED VERIFICATION ZONE · PROTECTED BASELINE ON MAIN</text>

    <g class="dg-box-firm">
      <rect x="342" y="54" width="486" height="44" rx="5"/>
      <text class="dg-s-num" x="356" y="75">1</text>
      <text class="dg-b-title" x="372" y="75">Deterministic kernel</text>
      <text class="dg-b-sub" x="372" y="90">Build · contract, arch, concurrency &amp; security checks · formal proofs where needed</text>

      <rect x="342" y="107" width="486" height="44" rx="5"/>
      <text class="dg-s-num" x="356" y="128">2</text>
      <text class="dg-b-title" x="372" y="128">Fresh AI evaluator</text>
      <text class="dg-b-sub" x="372" y="143">Clean session reading original intent + diff · findings are signal, not authority</text>

      <rect x="342" y="160" width="486" height="44" rx="5"/>
      <text class="dg-s-num" x="356" y="181">3</text>
      <text class="dg-b-title" x="372" y="181">Accountable human</text>
      <text class="dg-b-sub" x="372" y="196">Judges architecture, trade-offs &amp; residual risk · owns the production outcome</text>
    </g>

    <!-- Connector down to Evidence Register -->
    <line class="dg-wire-accent" x1="585" y1="216" x2="585" y2="240" marker-end="url(#dg-f4-acc)"/>

    <!-- Bottom SHA-bound Evidence Register -->
    <rect class="dg-box-firm-rect" x="16" y="244" width="828" height="68" rx="6"/>
    <text class="dg-kicker dg-k-ink" x="32" y="266">EVIDENCE REGISTER · SHA a61e0d2</text>
    <text class="dg-note" x="828" y="266" text-anchor="end">No aggregate % score · New commit resets verdicts</text>

    <rect class="dg-chip-pass" x="32" y="276" width="150" height="24" rx="4"/>
    <text class="dg-chip-t-pass" x="107" y="292" text-anchor="middle">Build &amp; types · PASS</text>

    <rect class="dg-chip-pass" x="192" y="276" width="150" height="24" rx="4"/>
    <text class="dg-chip-t-pass" x="267" y="292" text-anchor="middle">Contracts · PASS</text>

    <rect class="dg-chip-fail" x="352" y="276" width="184" height="24" rx="4"/>
    <text class="dg-chip-t-fail" x="444" y="292" text-anchor="middle">Race check · FAIL (blocks)</text>

    <rect class="dg-chip-open" x="546" y="276" width="150" height="24" rx="4"/>
    <text class="dg-chip-t-open" x="621" y="292" text-anchor="middle">Retry path · UNTESTED</text>

    <rect class="dg-chip-open" x="706" y="276" width="122" height="24" rx="4"/>
    <text class="dg-chip-t-open" x="767" y="292" text-anchor="middle">Sign-off · PENDING</text>
  </svg>`,
};

const riskTiers = [
  {
    id: "low",
    label: "Low risk",
    example: "Docs, copy, isolated non-critical UI",
    blast: "Narrow, bounded, instantaneously reversible with no persistent side effects.",
    verification: "Deterministic checks (lint, link/build checks, path-scope policy confirming no executable contracts changed).",
    merge: "Eligible for automated merge once standing policy checks pass.",
    release: "Routine publication under the standard deployment pipeline.",
  },
  {
    id: "medium",
    label: "Medium risk",
    example: "Standard feature or business-logic fix",
    blast: "Localized customer behavior; reversible via rollback or flag without data corruption.",
    verification: "Full deterministic suite + independent AI review against intent contract + visible evidence register.",
    merge: "Single accountable engineer approves the revision and owns its behavior.",
    release: "Normal rollout with standard behavioral monitoring.",
  },
  {
    id: "high",
    label: "High risk",
    example: "Auth, money movement, migrations, tenant isolation",
    blast: "Broad impact or irreversible external side effects (charges, messages, schema locks, data leaks).",
    verification: "Protected contract and invariant tests, concurrency/failure checks, independent review, explicit residual-risk note.",
    merge: "Domain owner sign-off required; typically merged inactive behind a feature gate.",
    release: "Separate release authority: staffed pilot cohort with defined pause and reconciliation procedures.",
  },
  {
    id: "meta",
    label: "Meta-change",
    example: "CI rules, shared agent instructions, protected verification baselines, approval policy",
    blast: "Small diff with systemic reach—changes safeguards governing every future candidate.",
    verification: "Evaluated under the existing policy in force; replay previously accepted and rejected cases to inspect delta.",
    merge: "Policy or platform owner approval mandatory. Self-approval or agent-only approval prohibited.",
    release: "Takes effect immediately upon merge; treat merge approval as live activation.",
  },
  {
    id: "unknown",
    label: "Unknown impact",
    example: "Shared defaults, unmapped dependencies, unclear callers",
    blast: "Unbounded because downstream consumers and recovery paths are not yet established.",
    verification: "Pause routine flow. Trace callers, identify owners, and map observable failure modes first.",
    merge: "Blocked until reclassified into a known tier with an explicit owner.",
    release: "Not eligible until blast radius and rollback or reconciliation paths are known.",
  },
];

const riskExplorerFigure = {
  title: "Risk-tier governance matrix",
  caption: "Match verification and approval authority to blast radius and reversibility. Merge eligibility and production release eligibility are distinct decisions.",
  html: `<fieldset class="rk-matrix" data-risk-explorer>
    <legend class="rk-legend">Inspect controls by change tier</legend>
    <div class="rk-tabs">
      ${riskTiers.map((t, i) => `<label class="rk-tab">
        <input type="radio" name="risk-tier" value="${t.id}"${i === 0 ? " checked" : ""}>
        <span>${t.label}</span>
      </label>`).join("")}
    </div>
    ${riskTiers.map((t, i) => `<div class="rk-panel" data-risk-panel="${t.id}"${i === 0 ? "" : " hidden"}>
      <div class="rk-summary">
        <strong>${t.example}</strong>
        <span>${t.blast}</span>
      </div>
      <dl class="rk-specs">
        <div><dt>Required verification</dt><dd>${t.verification}</dd></div>
        <div><dt>Merge authority</dt><dd>${t.merge}</dd></div>
        <div><dt>Release authority</dt><dd>${t.release}</dd></div>
      </dl>
    </div>`).join("")}
  </fieldset>`,
};

const evolveFigure = {
  title: "Behavioral drift under green infrastructure & upstream routing",
  caption: "Infrastructure graphs can remain flat while customer promises degrade. Hold expansion, reconcile work in flight, and route the permanent fix to the earliest upstream stage.",
  html(base) {
    return `<svg class="dg-svg" viewBox="0 0 860 352" role="img" aria-labelledby="dg-f5-t dg-f5-d">
      <title id="dg-f5-t">Technical vs behavioral rollout charts and upstream feedback router</title>
      <desc id="dg-f5-d">Top left shows flat green technical signals (0% errors, steady latency). Top right shows behavioral signals where overdue pending refunds cross the 10-minute threshold, triggering a rollout hold. Bottom half routes production surprises to the earliest upstream stage: Foundation, Intent, Verification, or Signals.</desc>
      <defs>
        <marker id="dg-f5-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1.5 2L8 5L1.5 8" fill="none" stroke="var(--d-teal)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </marker>
      </defs>

      <!-- Chart 1: Technical Signals (flat green) -->
      <rect class="dg-box-firm-rect" x="16" y="12" width="402" height="148" rx="6"/>
      <text class="dg-kicker dg-k-ink" x="32" y="34">TECHNICAL SIGNALS</text>
      <text class="dg-mono-sm dg-k-green" x="402" y="34" text-anchor="end">INFRA GREEN</text>
      <!-- Chart grid -->
      <line class="dg-hair" x1="36" y1="62" x2="398" y2="62"/>
      <line class="dg-hair" x1="36" y1="94" x2="398" y2="94"/>
      <line class="dg-axis" x1="36" y1="126" x2="398" y2="126"/>
      <!-- Steady latency curve & flat 0% error line -->
      <path class="dg-chart-muted" d="M 36 86 L 106 84 L 182 88 L 260 85 L 336 87 L 398 86"/>
      <path class="dg-chart-green" d="M 36 122 L 398 122"/>
      <text class="dg-mono-sm" x="398" y="78" text-anchor="end">p95 latency · 118ms</text>
      <text class="dg-mono-sm dg-k-green" x="398" y="116" text-anchor="end">5xx errors · 0.0%</text>
      <text class="dg-mono-xs" x="36" y="144">T0</text>
      <text class="dg-mono-xs" x="217" y="144" text-anchor="middle">T+5m</text>
      <text class="dg-mono-xs" x="398" y="144" text-anchor="end">T+10m</text>

      <!-- Chart 2: Behavioral Signals (drift above threshold) -->
      <rect class="dg-box-firm-rect" x="442" y="12" width="402" height="148" rx="6"/>
      <text class="dg-kicker dg-k-ink" x="458" y="34">BEHAVIORAL SIGNALS</text>
      <text class="dg-mono-sm dg-k-amber" x="828" y="34" text-anchor="end">HOLD EXPANSION</text>
      <!-- Threshold line -->
      <line class="dg-thresh" x1="462" y1="116" x2="824" y2="116"/>
      <text class="dg-mono-xs dg-k-amber" x="464" y="77">Pause on any overdue refund</text>
      <line class="dg-axis" x1="462" y1="126" x2="824" y2="126"/>
      <!-- Refunds become overdue at the ten-minute checkpoint -->
      <path class="dg-chart-amber" d="M 462 122 H 824 V 62"/>
      <circle cx="824" cy="62" r="4" fill="var(--d-amber)"/>
      <text class="dg-mono-sm dg-k-amber" x="816" y="54" text-anchor="end">2 / 20 overdue</text>
      <text class="dg-mono-xs" x="462" y="144">T0</text>
      <text class="dg-mono-xs" x="643" y="144" text-anchor="middle">T+5m</text>
      <text class="dg-mono-xs" x="824" y="144" text-anchor="end">T+10m</text>

      <!-- Upstream Feedback Router -->
      <text class="dg-kicker dg-k-teal" x="16" y="190">UPSTREAM FEEDBACK ROUTER · FIX THE EARLIEST STAGE THAT MISSED IT</text>

      <!-- Source node -->
      <rect class="dg-box-teal" x="16" y="236" width="166" height="62" rx="6"/>
      <text class="dg-b-title" x="30" y="261">Production issue</text>
      <text class="dg-b-sub" x="30" y="279">Why wasn't it caught?</text>

      <!-- Routing spine -->
      <path class="dg-wire-teal" d="M 182 267 H 222 M 222 214 V 322"/>
      <line class="dg-wire-teal" x1="222" y1="214" x2="620" y2="214" marker-end="url(#dg-f5-teal)"/>
      <line class="dg-wire-teal" x1="222" y1="250" x2="620" y2="250" marker-end="url(#dg-f5-teal)"/>
      <line class="dg-wire-teal" x1="222" y1="286" x2="620" y2="286" marker-end="url(#dg-f5-teal)"/>
      <line class="dg-wire-teal" x1="222" y1="322" x2="620" y2="322" marker-end="url(#dg-f5-teal)"/>

      <!-- Cause labels on tracks -->
      <rect class="dg-track-lbl" x="236" y="203" width="276" height="22" rx="3"/>
      <text class="dg-b-sub" x="244" y="218">Undocumented dependency or boundary leak</text>

      <rect class="dg-track-lbl" x="236" y="239" width="276" height="22" rx="3"/>
      <text class="dg-b-sub" x="244" y="254">Missing state transition or edge case</text>

      <rect class="dg-track-lbl" x="236" y="275" width="276" height="22" rx="3"/>
      <text class="dg-b-sub" x="244" y="290">Known invariant never exercised in checks</text>

      <rect class="dg-track-lbl" x="236" y="311" width="276" height="22" rx="3"/>
      <text class="dg-b-sub" x="244" y="326">Customer impact stayed invisible in rollout</text>

      <!-- Clickable target stage boxes -->
      <a class="dg-link-node" href="${base}stages/foundation/">
        <rect x="626" y="200" width="218" height="28" rx="5"/>
        <text class="dg-link-t" x="640" y="218">01 · Foundation &amp; Harness →</text>
      </a>
      <a class="dg-link-node" href="${base}stages/intent/">
        <rect x="626" y="236" width="218" height="28" rx="5"/>
        <text class="dg-link-t" x="640" y="254">02 · Intent &amp; Spec →</text>
      </a>
      <a class="dg-link-node" href="${base}stages/verify/">
        <rect x="626" y="272" width="218" height="28" rx="5"/>
        <text class="dg-link-t" x="640" y="290">04 · Verification &amp; Risk →</text>
      </a>
      <a class="dg-link-node" href="${base}stages/evolve/#signals">
        <rect x="626" y="308" width="218" height="28" rx="5"/>
        <text class="dg-link-t" x="640" y="326">05 · Production Signals →</text>
      </a>
    </svg>`;
  },
};

export const stageFigures = {
  foundation: foundationFigure,
  intent: intentFigure,
  execute: executeFigure,
  verify: verifyTrustFigure,
  risk: riskExplorerFigure,
  evolve: evolveFigure,
};

export const stageFigureStyles = `
/* Shared precision SVG diagram primitives */
.dg-svg { display: block; width: 100%; height: auto; }
.figure-body:has(.dg-scroll) { container-type: inline-size; }
.dg-scroll { overflow-x: auto; }
.dg-scroll .dg-svg { min-width: 860px; }
.dg-scroll-hint { display: none; margin-bottom: 10px; color: var(--muted); font-size: .82rem; }
@container (width < 860px) {
  .dg-scroll-hint { display: block; }
}
.dg-svg text { font-family: Geist, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.dg-kicker { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 650; letter-spacing: .045em; }
.dg-note { font-size: 11px; fill: var(--muted); }
.dg-mono-sm { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 560; fill: var(--muted); }
.dg-mono-xs { font-family: var(--mono) !important; font-size: 10px; fill: var(--subtle); }
.dg-k-muted { fill: var(--subtle); }
.dg-k-accent { fill: var(--accent); }
.dg-k-ink { fill: var(--ink); }
.dg-k-amber { fill: var(--d-amber); }
.dg-k-green { fill: var(--d-green); }
.dg-k-teal { fill: var(--d-teal); }
.dg-b-title { font-size: 13px; font-weight: 620; fill: var(--ink); letter-spacing: -.01em; }
.dg-b-sub { font-size: 11.2px; fill: var(--muted); }
.dg-s-num { font-family: var(--mono) !important; font-size: 11px; font-weight: 650; fill: var(--accent); }

.dg-zone-dashed { fill: var(--page); stroke: var(--diag-stroke); stroke-width: 1.3; stroke-dasharray: 5 3.5; }
.dg-zone-solid { fill: color-mix(in srgb, var(--tint) 34%, var(--page)); stroke: color-mix(in srgb, var(--accent) 48%, var(--diag-stroke)); stroke-width: 1.35; }
.dg-box-soft rect { fill: var(--paper); stroke: var(--line); stroke-width: 1.2; }
.dg-box-firm rect, .dg-box-firm-rect { fill: var(--page); stroke: var(--diag-stroke); stroke-width: 1.3; }
rect.dg-box-accent { fill: color-mix(in srgb, var(--tint) 42%, var(--page)); stroke: var(--accent); stroke-width: 1.4; }
.dg-box-green rect { fill: color-mix(in srgb, var(--d-green) 10%, var(--page)); stroke: var(--d-green); stroke-width: 1.35; }
.dg-box-red rect { fill: color-mix(in srgb, var(--d-red) 9%, var(--page)); stroke: var(--d-red); stroke-width: 1.35; }
.dg-box-teal { fill: color-mix(in srgb, var(--d-teal) 10%, var(--page)); stroke: var(--d-teal); stroke-width: 1.4; }
.dg-diamond { fill: var(--page); stroke: var(--ink); stroke-width: 1.5; }

.dg-wall-bar { fill: var(--ink); }
.dg-wall-text { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 600; fill: var(--page); letter-spacing: .04em; }
.dg-trust-line { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 6 4; }
.dg-wall-pill { fill: var(--accent); }
.dg-wall-pill-t { font-family: var(--mono) !important; font-size: 9.5px; font-weight: 700; fill: var(--page); letter-spacing: .04em; }
.dg-pill-bg { fill: var(--paper); }

.dg-hair { stroke: var(--soft-line); stroke-width: 1; }
.dg-sep-dashed { stroke: var(--line); stroke-width: 1.25; stroke-dasharray: 5 4; }
.dg-arc-muted { fill: none; stroke: var(--muted); stroke-width: 1.5; }
.dg-wire { fill: none; stroke: var(--diag-arrow); stroke-width: 1.5; }
.dg-wire-accent { fill: none; stroke: var(--accent); stroke-width: 1.55; }
.dg-wire-amber { fill: none; stroke: var(--d-amber); stroke-width: 1.55; }
.dg-wire-green { fill: none; stroke: var(--d-green); stroke-width: 1.55; }
.dg-wire-red { fill: none; stroke: var(--d-red); stroke-width: 1.55; }
.dg-wire-teal { fill: none; stroke: var(--d-teal); stroke-width: 1.5; }
.dg-dash { stroke-dasharray: 5 3.5; }

.dg-chip-pass { fill: color-mix(in srgb, var(--d-green) 13%, var(--page)); stroke: color-mix(in srgb, var(--d-green) 42%, var(--line)); stroke-width: 1; }
.dg-chip-fail { fill: color-mix(in srgb, var(--d-red) 13%, var(--page)); stroke: color-mix(in srgb, var(--d-red) 45%, var(--line)); stroke-width: 1; }
.dg-chip-open { fill: var(--paper); stroke: var(--line); stroke-width: 1; }
.dg-chip-t-pass { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 600; fill: var(--d-green); }
.dg-chip-t-fail { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 600; fill: var(--d-red); }
.dg-chip-t-open { font-family: var(--mono) !important; font-size: 10.5px; font-weight: 560; fill: var(--muted); }

/* Stage 05 telemetry & router */
.dg-axis { stroke: var(--diag-stroke); stroke-width: 1.2; }
.dg-thresh { stroke: var(--d-amber); stroke-width: 1.2; stroke-dasharray: 4 3; }
.dg-chart-muted { fill: none; stroke: var(--muted); stroke-width: 1.8; }
.dg-chart-green { fill: none; stroke: var(--d-green); stroke-width: 2; }
.dg-chart-amber { fill: none; stroke: var(--d-amber); stroke-width: 2.2; }
.dg-track-lbl { fill: var(--paper); }
.dg-link-node { cursor: pointer; text-decoration: none; }
.dg-link-node rect { fill: var(--page); stroke: var(--diag-stroke); stroke-width: 1.25; transition: stroke .14s, fill .14s; }
.dg-link-node:hover rect, .dg-link-node:focus-visible rect { stroke: var(--accent); fill: var(--tint); }
.dg-link-t { font-family: var(--mono) !important; font-size: 11px; font-weight: 600; fill: var(--accent); }

/* Stage 04B: Clean flat interactive risk-tier specification matrix */
.rk-matrix { border: 0; padding: 0; margin: 0; }
.rk-legend { font-size: .85rem; color: var(--muted); margin-bottom: 10px; }
.rk-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  border-bottom: 1px solid var(--line);
  margin-bottom: 16px;
}
.rk-tab { position: relative; cursor: pointer; }
.rk-tab input { position: absolute; opacity: 0; pointer-events: none; }
.rk-tab span {
  display: inline-block;
  padding: 9px 14px;
  font-size: .86rem;
  font-weight: 530;
  color: var(--muted);
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  transition: color .12s, border-color .12s;
}
.rk-tab:hover span { color: var(--ink); }
.rk-tab input:checked + span {
  color: var(--accent);
  border-bottom-color: var(--accent);
  font-weight: 630;
}
.rk-tab input:focus-visible + span { outline: 2px solid var(--accent); outline-offset: -2px; border-radius: 4px; }
.rk-panel {
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--page);
  overflow: hidden;
}
.rk-summary {
  padding: 13px 16px;
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}
.rk-summary strong { display: block; font-size: .95rem; color: var(--ink); font-weight: 620; }
.rk-summary span { display: block; margin-top: 3px; font-size: .86rem; color: var(--muted); }
.rk-specs {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.rk-specs > div { padding: 14px 16px; }
.rk-specs > div + div { border-left: 1px solid var(--soft-line); }
.rk-specs dt { font: 600 .74rem/1.4 var(--mono); text-transform: uppercase; letter-spacing: .05em; color: var(--subtle); margin-bottom: 6px; }
.rk-specs dd { margin: 0; font-size: .88rem; line-height: 1.56; color: var(--text); }

@media (max-width: 720px) {
  .rk-specs { grid-template-columns: 1fr; }
  .rk-specs > div + div { border-left: 0; border-top: 1px solid var(--soft-line); }
}
`;
