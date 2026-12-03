// Each strip represents the same twenty orders, with the final two held in place.
function cohortStrip(followUp) {
  return Array.from({ length: 20 }, (_, index) => {
    const outcome = index < 18 ? "matched" : followUp ? "reconciled" : "pending";
    return `<span class="oc-cell oc-${outcome}"></span>`;
  }).join("");
}

const release = {
  title: "What happened to the first 20 cancellations?",
  caption: "The clock starts when each cancellation is accepted. A ten-minute window is illustrative. Choose a window that reflects the dependency and the promise made to customers.",
  html: `<div class="op-figure oc-cohort">
    <div class="oc-key"><span>One cell per cancellation</span><span>Same 20 orders in both rows</span></div>
    <div class="oc-row">
      <h3>At ten minutes</h3>
      <div class="oc-strip" aria-hidden="true">${cohortStrip(false)}</div>
      <ul class="oc-legend"><li><i class="oc-matched" aria-hidden="true"></i><strong>18</strong> issued and confirmed on screen</li><li><i class="oc-pending" aria-hidden="true"></i><strong>2</strong> still pending on screen</li></ul>
    </div>
    <div class="oc-row">
      <h3>After reconciliation</h3>
      <div class="oc-strip" aria-hidden="true">${cohortStrip(true)}</div>
      <ul class="oc-legend"><li><i class="oc-matched" aria-hidden="true"></i><strong>18</strong> previously confirmed</li><li><i class="oc-reconciled" aria-hidden="true"></i><strong>2</strong> matched to existing provider refunds</li></ul>
    </div>
    <dl class="oc-response">
      <div><dt>New exposure</dt><dd>Keep the next cohort closed.</dd></div>
      <div><dt>Accepted cancellations</dt><dd>Continue confirmations and reconcile outstanding refunds.</dd></div>
    </dl>
  </div>`,
};

const learn = {
  title: "Trace R84 back to the missing decision",
  caption: "Read the routes in order. In R84, the expected response to a matching late event was missing from the acceptance cases. The new case also gives independent verification an observable result.",
  html(base) {
    return `<div class="op-figure of-feedback">
    <div class="of-trace">
      <h3>Refund R84</h3>
      <ol class="of-events">
        <li><span class="of-time">Minute 0</span><strong>Provider issues R84</strong><span>Payments awaits confirmation.</span></li>
        <li><span class="of-time">Minute 12</span><strong>Payments reconciles R84</strong><span>The order now shows a confirmed refund.</span></li>
        <li><span class="of-time">Minute 18</span><strong>Confirmation arrives</strong><span>A matching event opens another review task.</span></li>
      </ol>
    </div>
    <div class="of-diagnosis">
      <h3>Which upstream decision was missing?</h3>
      <dl class="of-routes">
        <div><dt>Delivery timing or ownership is unknown</dt><dd><a href="${base}stages/context/#record-external-guarantees">Project contract</a></dd></div>
        <div class="of-actual"><dt>Expected behavior after reconciliation is unspecified</dt><dd><a href="${base}stages/intent/#describe-the-observable-outcome">Acceptance case</a><span>R84</span></dd></div>
        <div><dt>The promise is clear but the ordering was untested</dt><dd><a href="${base}stages/verify/#choose-a-counterexample">Independent check</a></dd></div>
        <div><dt>The replay passes but customer impact is invisible</dt><dd><a href="${base}stages/release/#define-the-outcome-and-window">Production signal</a></dd></div>
      </dl>
    </div>
  </div>`;
  },
};

export const operationsFigures = { release, learn };
