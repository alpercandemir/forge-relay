const first = "a61e0d2";
const fixed = "b84c317";

const verification = {
  title: "How three reviewers read one candidate",
  caption: "A protected check supplies a repeatable result. A fresh evaluator can find a missing case. An accountable engineer decides which claim the records support.",
  html: `<div class="rv-trace">
    <div class="rv-history">
      <span class="rv-mark rv-dash" aria-hidden="true"></span>
      <p><strong>Previous head <code>${first}</code></strong> · Sequential checks passed. The evaluator reproduced a refund instruction on a dispatched order.</p>
    </div>
    <div class="rv-head"><strong>Corrected head</strong> <code>${fixed}</code></div>
    <div class="rv-lanes">
      <div class="rv-lane"><h3>Protected checks</h3><p>Run ownership and order-transition assertions from the approved baseline on the new head.</p><strong>Observed</strong><span>The other customer’s request was denied. Both services’ records stayed unchanged.</span></div>
      <div class="rv-lane"><h3>Fresh evaluator</h3><p>Derive the dispatch race from the accepted cases. Force both commit orderings against the fix.</p><strong>Observed</strong><span>Dispatch won with zero refund instructions. Cancellation won with one.</span></div>
      <div class="rv-lane"><h3>Accountable engineer</h3><p>Trace the winning transition and compare both findings with the domain contract.</p><strong>Judgment</strong><span>Close the Orders race finding. Keep provider-side retry evidence open for Payments.</span></div>
    </div>
    <div class="rv-result"><strong>Review record for <code>${fixed}</code></strong><span>The order transition is verified. A claim about actual money moved needs a provider record.</span></div>
  </div>`,
};

const scenarios = [
  {
    id: "refund", label: "Refund", change: "A cancellation can move money", effect: "An issued refund survives rollback.",
    evidence: "On the corrected head, verify order ownership, both dispatch orderings and the provider outcome after a retry. Check that an expired, uncertain attempt goes to reconciliation.",
    merge: "Domain approval", mergeDetail: "Orders and Payments approve the revision with the feature disabled.",
    exposure: "Pilot only", exposureDetail: "The release owner starts the named accounts with Payments coverage. A confirmed duplicate stops new exposure.",
  },
  {
    id: "typo", label: "Help typo", change: "A help article corrects a spelling error", effect: "Only non-executable text changes. A revert restores the previous article.",
    evidence: "Inspect the rendered sentence and changed paths. Confirm the documentation policy covers the edit and no executable example changed.",
    merge: "Routine path", mergeDetail: "The standing documentation policy permits automatic merge after its checks pass.",
    exposure: "Normal publication", exposureDetail: "The documentation owner’s existing publication rule covers this correction.",
  },
  {
    id: "unknown", label: "Unknown callers", change: "A shared default changes", effect: "The team cannot yet identify which background workers consume the default.",
    evidence: "Trace callers with the component owner. Establish which current behaviors change and how a worker can recover before choosing checks.",
    merge: "Hold for assessment", mergeDetail: "The component owner must establish impact and assign the relevant approval path.",
    exposure: "None", exposureDetail: "Revisit activation after the affected owners and first observable failure are known.",
  },
  {
    id: "policy", label: "Policy edit", change: "A required review becomes optional", effect: "A small diff changes which future candidates can enter the shared codebase.",
    evidence: "Apply the current rule to this proposal. Replay a previously rejected and a previously accepted change under the proposed rule. Inspect which outcomes differ.",
    merge: "Policy owner required", mergeDetail: "Record the newly permitted cases and obtain approval under the policy in force.",
    exposure: "Activates on merge", exposureDetail: "If the change governs the next review immediately, complete the activation decision before merging.",
  },
];

function riskCase(item) {
  return `<div class="rv-scenario" data-case="${item.id}">
    <div class="rv-risk-input"><strong>${item.change}</strong><span>${item.effect}</span></div>
    <div class="rv-evidence"><h3>Required evidence</h3><p>${item.evidence}</p></div>
    <div class="rv-permissions">
      <div><h3>Merge decision</h3><strong>${item.merge}</strong><p>${item.mergeDetail}</p></div>
      <div><h3>Customer or system exposure</h3><strong>${item.exposure}</strong><p>${item.exposureDetail}</p></div>
    </div>
  </div>`;
}

const approval = {
  title: "Which permissions follow from the risk?",
  caption: "These four example policies show how reversibility, uncertain reach and changes to the approval rules can alter who decides and what they may authorize.",
  html: `<fieldset class="rv-risk">
    <legend>Choose a change to inspect</legend>
    <div class="rv-choices">${scenarios.map((item, index) => `<label><input type="radio" name="review-risk-change" value="${item.id}"${index === 0 ? " checked" : ""}><span>${item.label}</span></label>`).join("")}</div>
    ${scenarios.map(riskCase).join("")}
  </fieldset>`,
};

export const reviewFigures = { verify: verification, approve: approval };

export const pullRequestRecord = {
  title: "An example pull request with conflicting results",
  caption: "This illustrative record captures the first candidate. The corrected candidate has a different revision and its own review.",
  html: `<div class="rv-pr">
    <header class="rv-pr-head"><div><span>Cancellation change · PR 42</span><h3>Allow a customer to cancel a paid order before dispatch</h3></div><strong>Changes requested</strong></header>
    <dl class="rv-pr-facts">
      <div><dt>Original task</dt><dd><a href="../intent/#example">Accepted cancellation cases</a>. Orders must commit either cancellation or dispatch. Payments must issue at most one refund.</dd></div>
      <div><dt>Candidate</dt><dd><code>${first}</code> · Orders and Payments</dd></div>
      <div><dt>Behavioral change</dt><dd>Cancellation records a pending refund instruction and returns an updated order. A worker carries that instruction to Payments. The candidate reads eligibility before it writes the instruction.</dd></div>
    </dl>
    <div class="rv-pr-checks">
      <div><strong class="rv-state rv-pass">Passed</strong><p><b>Repeatable CI checks.</b> Build and sequential contract cases passed on <code>${first}</code>. The suite finished dispatch before it attempted cancellation.</p></div>
      <div><strong class="rv-state rv-fail">Failed</strong><p><b>Independent race check.</b> Paused cancellation, committed dispatch, then resumed cancellation. Orders recorded one dispatched order and one refund instruction. The expected instruction count was zero.</p></div>
      <div><strong class="rv-state">Untested</strong><p><b>Provider effect.</b> The race fixture stopped at the Orders boundary. It supplied no provider transaction record. Payments still needs to exercise a lost response and an expired retry.</p></div>
    </div>
    <div class="rv-pr-disposition"><strong>Disposition</strong><p>The Orders reviewer blocks merge and exposure on <code>${first}</code>. Rework the contested transition and replay both orderings. New results belong to <code>${fixed}</code>, the later candidate considered for a pilot.</p></div>
  </div>`,
};
