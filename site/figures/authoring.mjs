const ownership = `
<div class="af-figure af-ownership">
  <svg class="af-wide af-svg" viewBox="0 0 800 260" role="img" aria-labelledby="af-owners-title af-owners-desc">
    <title id="af-owners-title">Write permissions for an order cancellation</title>
    <desc id="af-owners-desc">Orders commits the order change and its refund instruction together. It may request a refund through Payments. It cannot write the refund ledger. Payments owns the refund identity and ledger write.</desc>
    <rect class="af-domain" x="7" y="6" width="302" height="246" rx="8"/>
    <rect class="af-domain" x="491" y="6" width="302" height="246" rx="8"/>
    <text class="af-title" x="24" y="38">Orders</text>
    <text class="af-title" x="508" y="38">Payments</text>
    <rect class="af-process" x="23" y="59" width="270" height="59" rx="5"/>
    <text class="af-label" x="37" y="82">Cancellation handler</text>
    <text class="af-note" x="37" y="104">Checks customer and eligibility</text>
    <rect class="af-process" x="507" y="59" width="270" height="59" rx="5"/>
    <text class="af-label" x="521" y="82">Refund handler</text>
    <text class="af-note" x="521" y="104">Finds or creates a refund identity</text>
    <text class="af-operation" x="400" y="76" text-anchor="middle">Request refund</text>
    <path class="af-allowed" d="M294 87H505 m-8 -5 8 5-8 5"/>
    <path class="af-local" d="M47 119v62 m-5-8 5 8 5-8 M531 119v62 m-5-8 5 8 5-8"/>
    <text class="af-note" x="63" y="157">One commit</text>
    <text class="af-note" x="547" y="157">Ledger write</text>
    <rect class="af-store" x="23" y="187" width="270" height="49" rx="4"/>
    <path class="af-rule" d="M30 188v47"/>
    <text class="af-code" x="39" y="217">Order + refund instruction</text>
    <rect class="af-store" x="507" y="187" width="270" height="49" rx="4"/>
    <path class="af-rule" d="M514 188v47"/>
    <text class="af-code" x="523" y="217">Refund + provider reference</text>
    <path class="af-denied" d="M294 104h35q8 0 8 8v91q0 8 8 8h127"/>
    <path class="af-stop" d="m474 205 12 12 m0-12-12 12"/>
    <text class="af-rejected" x="409" y="176" text-anchor="middle">Direct ledger write</text>
    <text class="af-denial" x="409" y="196" text-anchor="middle">Denied by role</text>
  </svg>
  <div class="af-narrow af-owners-small">
    <div class="af-owner"><strong>Orders</strong><span>Checks eligibility and commits the order change with its refund instruction.</span></div>
    <div class="af-route"><span aria-hidden="true">↓</span> Request refund</div>
    <div class="af-owner"><strong>Payments</strong><span>Records the refund identity and provider reference in its own ledger.</span></div>
    <p class="af-denied-note"><span aria-hidden="true">×</span> Direct ledger writes from the Orders role are denied.</p>
  </div>
</div>`;

const histories = `
<div class="af-figure af-histories">
  <p class="af-initial"><strong>Same initial state</strong><span>Paid order · owned by caller · awaiting dispatch</span></p>
  <svg class="af-wide af-svg af-race" viewBox="0 0 780 205" role="img" aria-labelledby="af-history-title af-history-desc">
    <title id="af-history-title">The order can take one of two paths</title>
    <desc id="af-history-desc">If cancellation commits first, dispatch is refused and one refund is due. If dispatch commits first, cancellation is refused and no refund is due.</desc>
    <text class="af-note" x="104" y="24">First transition</text>
    <text class="af-note" x="329" y="24">Competing transition</text>
    <text class="af-note" x="594" y="24">Committed outcome</text>
    <path class="af-race-wire" d="M12 108h25q9 0 9-9V72q0-8 8-8h50 M37 108q9 0 9 9v30q0 8 8 8h50 M105 64h486 M105 155h486"/>
    <circle class="af-origin" cx="12" cy="108" r="4"/>
    <circle class="af-commit" cx="104" cy="64" r="7"/>
    <circle class="af-commit" cx="104" cy="155" r="7"/>
    <path class="af-stop" d="m331 58 12 12m0-12-12 12 m0 79 12 12m0-12-12 12"/>
    <text class="af-label" x="104" y="94">Cancel commits</text>
    <text class="af-label" x="329" y="94">Dispatch refused</text>
    <text class="af-label" x="104" y="185">Dispatch commits</text>
    <text class="af-label" x="329" y="185">Cancel refused</text>
    <rect class="af-store" x="591" y="40" width="178" height="57" rx="5"/>
    <text class="af-label" x="606" y="64">Cancelled</text>
    <text class="af-note" x="606" y="84">One refund due</text>
    <rect class="af-store" x="591" y="131" width="178" height="57" rx="5"/>
    <text class="af-label" x="606" y="155">In dispatch</text>
    <text class="af-note" x="606" y="175">No refund due</text>
  </svg>
  <table class="af-narrow af-race-table">
    <caption class="af-sr">Outcomes when cancellation and dispatch compete for the same order</caption>
    <thead><tr><th scope="col">First transition</th><th scope="col">Competing transition</th><th scope="col">Committed outcome</th></tr></thead>
    <tbody>
      <tr>
        <td data-step="First transition"><span class="af-event af-winner"><span aria-hidden="true">✓</span> Cancel commits</span></td>
        <td data-step="Competing transition"><span class="af-event af-loser"><span aria-hidden="true">×</span> Dispatch refused</span></td>
        <td data-step="Committed outcome"><strong>Cancelled</strong><small>One refund due</small></td>
      </tr>
      <tr>
        <td data-step="First transition"><span class="af-event af-winner"><span aria-hidden="true">✓</span> Dispatch commits</span></td>
        <td data-step="Competing transition"><span class="af-event af-loser"><span aria-hidden="true">×</span> Cancel refused</span></td>
        <td data-step="Committed outcome"><strong>In dispatch</strong><small>No refund due</small></td>
      </tr>
    </tbody>
  </table>
  <p class="af-invariant"><b>Invariant</b><span>A dispatched order cannot acquire a cancellation refund.</span></p>
</div>`;

// The two panels share the same lost acknowledgement and differ only after the worker restarts.
function replayTrace(expired) {
  const variant = expired ? "expired" : "active";
  const action = expired ? "Look up the original transfer for R17" : "Replay R17 with the original amount and currency";
  const response = expired ? "A matching transfer P88 is found" : "Return the existing transfer P88";
  const result = expired
    ? "One send, one lookup. Match the identity, amount and currency before confirming R17. An inconclusive lookup leaves the refund pending for reconciliation."
    : "Two sends, one transfer. Within its documented window the provider recognizes the same request and returns P88. Payments records P88 against R17.";
  return `<div class="af-trace af-trace-${variant}">
    <svg class="af-wide af-svg" viewBox="0 0 760 272" role="img" aria-labelledby="af-${variant}-title af-${variant}-desc">
      <title id="af-${variant}-title">Refund recovery ${expired ? "after" : "inside"} the replay window</title>
      <desc id="af-${variant}-desc">Payments persists R17, sends it and loses the provider's acknowledgement for P88. After restart the worker acts as follows. ${action}. ${response}.</desc>
      <rect class="af-participant" x="24" y="4" width="192" height="38" rx="5"/>
      <rect class="af-participant" x="545" y="4" width="191" height="38" rx="5"/>
      <text class="af-label" x="120" y="29" text-anchor="middle">Payments worker</text>
      <text class="af-label" x="640" y="29" text-anchor="middle">Payment provider</text>
      <path class="af-life" d="M120 42v224 M640 42v224"/>
      <text class="af-msg" x="380" y="62" text-anchor="middle">Send refund with stored identity R17</text>
      <path class="af-send" d="M120 73h518 m-8 -5 8 5-8 5"/>
      <circle class="af-point" cx="120" cy="73" r="3"/>
      <text class="af-msg" x="409" y="102" text-anchor="middle">Transfer P88 issued · acknowledgement lost</text>
      <path class="af-lost" d="M640 114H206"/>
      <path class="af-stop" d="m193 109 10 10 m0-10-10 10"/>
      <path class="af-separator" d="M24 150h245 m222 0h245"/>
      <text class="af-break" x="380" y="155" text-anchor="middle">Worker restarts · R17 pending</text>
      <text class="af-msg" x="380" y="189" text-anchor="middle">${action}</text>
      <path class="af-send" d="M120 200h518 m-8 -5 8 5-8 5"/>
      <circle class="af-point" cx="120" cy="200" r="3"/>
      <text class="af-msg" x="380" y="235" text-anchor="middle">${response}</text>
      <path class="af-return" d="M640 246H122 m8 -5-8 5 8 5"/>
      <circle class="af-point" cx="640" cy="246" r="3"/>
    </svg>
    <div class="af-narrow af-pocket-trace">
      <div class="af-parties"><strong>Payments</strong><strong>Provider</strong></div>
      <ol aria-label="Refund messages in time order">
        <li class="af-to"><span class="af-sr">Payments to provider. </span>Send refund R17<i aria-hidden="true"></i></li>
        <li class="af-missed"><span class="af-sr">Provider to Payments. </span>P88 issued · reply lost<i aria-hidden="true"></i></li>
        <li class="af-restart">Worker restarts · R17 pending</li>
        <li class="af-to"><span class="af-sr">Payments to provider. </span>${expired ? "Look up the original transfer" : "Resend the same R17"}<i aria-hidden="true"></i></li>
        <li class="af-back"><span class="af-sr">Provider to Payments. </span>${expired ? "Find matching transfer P88" : "Return existing transfer P88"}<i aria-hidden="true"></i></li>
      </ol>
    </div>
    <p class="af-trace-result">${result}</p>
  </div>`;
}

const replay = `
<div class="af-figure af-recovery">
  <fieldset class="af-selector">
    <legend>When does the worker restart?</legend>
    <input class="af-choice" type="radio" name="af-window" id="af-within-window" checked>
    <label class="af-option" for="af-within-window">Inside the replay window</label>
    <input class="af-choice" type="radio" name="af-window" id="af-after-expiry">
    <label class="af-option" for="af-after-expiry">After expiry</label>
    ${replayTrace(false)}${replayTrace(true)}
  </fieldset>
</div>`;

export const authoringFigures = {
  context: {
    title: "Follow the permitted write path",
    caption: "A service boundary has an observable consequence. Orders can ask Payments to act. Its role has no ledger write permission.",
    html: ownership,
  },
  intent: {
    title: "One starting order, two legal histories",
    caption: "Read each history from the first committed transition. The order in which the screens opened has no bearing on the result.",
    html: histories,
  },
  build: {
    title: "Replay a refund after a lost response",
    caption: "R17 is the refund identity stored by Payments. P88 is the provider’s transfer record. The provider contract determines which recovery action is safe.",
    html: replay,
  },
};
