export default {
  id: "project-layout",
  icon: "context",
  title: "Project layout & documents",
  href: "project-layout/",
  group: "Getting started",
  description: "Arrange a repository so a fresh contributor can locate a change, find its constraints, run a check and explain the result.",
  intro: "Give a new engineer or agent a checkout and ask them to let a customer cancel an order before dispatch. Before editing, can they find the write that stops shipment, the owner of refunds, and a check that would catch a mistake?",
  sections: [
    {
      id: "follow-the-change",
      title: "Trace a change through the repository",
      summary: "Keep a business operation, its local tests and its public contract easy to locate.",
      body: () => `<p>Follow one real task before moving any files. Where is the eligibility decision today? Which interface lets it request a refund? Where would a reviewer see the first failing example? In the illustrative layout below, both owners can be found from the nouns in the task. The same boundaries can be packages in a monolith or separate repositories.</p>
        <figure class="repo-exhibit"><figcaption>One checkout for the cancellation example</figcaption><div class="repo-tree">
          <div><code>orders/cancellation/</code><span>Commits cancellation or dispatch. Keeps the state-transition checks beside the code.</span></div>
          <div><code>payments/refunds/</code><span>Owns refund identities, provider calls and reconciliation.</span></div>
          <div><code>contracts/refund-request/</code><span>Defines the message both sides agree to, with a valid example.</span></div>
          <div><code>tests/acceptance/cancellation/</code><span>Runs the customer scenarios across both modules using disposable records.</span></div>
          <div><code>docs/decisions/</code><span>Explains choices whose consequences outlive the current implementation.</span></div>
        </div></figure>
        <p>A folder makes an owner discoverable. Enforce the boundary separately. For this system, the Orders process has permission to submit a refund request and Payments alone has write access to its ledger. If the existing layout already exposes those facts, a short map is enough.</p>`,
    },
    {
      id: "split-at-the-contract",
      title: "Split parallel work at a tested interface",
      summary: "Give each agent a complete, independently verifiable change and agree on the shared message first.",
      body: () => `<p>Two agents can work on cancellation once the teams agree on what crosses the boundary. In this example the Orders author produces the refund instruction and the Payments author consumes it. Put a sample message next to its contract so both can work against the same example.</p>
      <figure class="repo-exhibit"><figcaption>Two local checks, one integration check</figcaption>
        <div class="contract-route"><div><strong>Orders emits</strong><span>One instruction when cancellation wins</span></div><div class="contract-message"><strong>Refund instruction</strong><code>cancellation C41<br>charge P12<br>amount 24.00 USD</code></div><div><strong>Payments accepts</strong><span>A repeat of C41 resolves to its existing refund</span></div></div>
        <p>After integration, deliver the saved instruction twice. Inspect Payments and the simulated provider for one refund of 24.00 USD against P12.</p>
      </figure>
      <p>Give each author an isolated checkout and fresh fixture data. If either discovers that the instruction needs another field, pause the dependent work and agree on the contract change. Otherwise both local tests can pass while the producer and consumer disagree about the message.</p>`,
    },
    {
      id: "route-the-question",
      title: "Give each recurring question a home",
      summary: "Choose where vocabulary, current architecture, coding conventions, verification and decision history live.",
      body: () => `<p>Suppose Support uses “refunded” to mean the money is visible in the customer’s account. Payments can establish only that the provider has issued the refund. Settle that distinction once, then link the screen wording and the acceptance example to the agreed definition.</p>
        <table class="manual-table"><caption>Suggested documents for a team that needs these distinctions</caption><thead><tr><th scope="col">Where to look</th><th scope="col">The question it should answer</th></tr></thead><tbody>
        <tr><th scope="row"><code>GLOSSARY.md</code></th><td>What does “refund confirmed” mean here? Give the definition, the observation that justifies it and a nearby term people confuse with it.</td></tr>
        <tr><th scope="row"><code>ARCHITECTURE.md</code></th><td>Which module owns that fact? Show who writes each record, what crosses the boundary and where a request can fail partway.</td></tr>
        <tr><th scope="row"><code>CODING_STANDARDS.md</code></th><td>How should a new handler fit the existing code? Point to a representative handler, explain the project-specific convention and link any automated rule.</td></tr>
        <tr><th scope="row"><code>QUALITY.md</code></th><td>How do we know a retry is safe? Give the fixture, the command, what to inspect, and which dependency is simulated.</td></tr>
        <tr><th scope="row"><code>docs/decisions/</code></th><td>Why did the team choose asynchronous refunds? Preserve the original constraints, alternatives, decision and accepted cost.</td></tr>
        </tbody></table>
        <p>Vocabulary and architecture describe different parts of the domain model. The transition rules and their executable examples supply details that neither document can express by naming things alone. A small project can put all of this in sections of its existing guide. Split a section when readers repeatedly need to find or maintain it independently.</p>`,
    },
    {
      id: "write-the-entry-point",
      title: "Write the route a contributor should take",
      summary: "Use a short AGENTS.md to direct a task toward the relevant owner, contract and check.",
      body: () => `<p>A short <code>AGENTS.md</code> is useful when it answers “where next?” Give people the same route from the project README. This example takes a contributor straight from an order change to the contract and its verification instructions.</p>
        <div class="manual-sample"><h3>Excerpt from the example project’s AGENTS.md</h3><ol>
          <li>For an order-state change, read “Dispatch and cancellation” in <code>ARCHITECTURE.md</code>. Find the transition in <code>orders/cancellation/</code>.</li>
          <li>If the change emits a refund request, read <code>contracts/refund-request/</code> before editing either side.</li>
          <li>Run the cancellation acceptance case described in <code>QUALITY.md</code>. A change to the refund message also needs the Payments owner’s review.</li>
        </ol></div>
        <p>Link to the actual rule and keep the file path current. This can reduce unnecessary reading when the entry point routes by task. A long list that tells every agent to read every file still makes every change pay the full cost.</p>`,
    },
    {
      id: "make-the-path-runnable",
      title: "Make the first useful check cheap to run",
      summary: "Pair each editable boundary with a repeatable local check and a separate independent check.",
      body: base => `<p>Give the cancellation module a fixture with a paid, undispatched order and a fake provider that records issued refunds. The local check should start with fresh records each time. Here is the command contract the example team puts in its quality guide.</p>
        <div class="manual-sample"><h3>Excerpt from the example project’s QUALITY.md</h3><pre class="specimen" tabindex="0" role="region" aria-label="Example local check"><code>./check cancellation --case lost-refund-response

Setup    Paid order O41. Drop the reply after the provider issues R17.
Action   Restart the worker and replay inside the provider’s retry window.
Expect   Order cancelled. Both attempts refer to one issued transfer.
Fail     Two distinct provider transfers for the same cancellation.</code></pre></div>
        <p>Two outbound calls can be a valid retry. Inspect the provider’s issued transfers to detect a duplicate. The builder can exercise this case with disposable data, while the independent reviewer chooses a sequence the author missed. If each attempt requires staging credentials and a shared order that someone must manually reset, fix the fixture before giving the agent more autonomy. <a href="${base}stages/build/#diagram">Follow the two possible recovery paths.</a></p>`,
    },
    {
      id: "supersede-a-decision",
      title: "Preserve why a decision changed",
      summary: "Review an ADR in draft, preserve its accepted rationale, and link a later replacement.",
      body: () => `<p>An architecture decision record (ADR) earns its place when someone could reasonably choose differently. Suppose the team first required the cancellation request to wait for the provider. A later run shows that the provider can issue a refund while the calling process times out. That observation changes the design.</p>
        <figure class="repo-exhibit"><figcaption>Two entries in the example decision log</figcaption>
        <div class="adr-history"><div><small>ADR 003 · Superseded by 009</small><strong>Wait for refund confirmation</strong><p>The original team accepted slower cancellations to keep one immediate customer-visible result.</p></div>
        <div><small>ADR 009 · Accepted</small><strong>Record the refund as pending</strong><p>Orders can commit cancellation while Payments resolves the outcome. The team accepts a pending state and ongoing reconciliation work.</p></div></div></figure>
        <p>Edit the draft as the team weighs alternatives. Once accepted, preserve the decision and the reasoning people acted on. To reverse it, write a new record and link the two. A status update or a labelled correction can keep the history navigable. Update the current architecture and behavior examples when the new choice takes effect.</p>`,
    },
    {
      id: "try-a-fresh-checkout",
      title: "Test the layout with someone new",
      summary: "Use a fresh checkout and an actual change request to find stale instructions and missing boundaries.",
      body: () => `<p>Hand the original cancellation request to someone who did not write the guide. Before they edit anything, ask them to point to the owner of eligibility, find where duplicate refunds are checked and run that check. If they search four documents for the same rule, keep one authoritative version. If the check passes while the fake provider records two refunds, repair the check. The failed attempt tells you whether the gap is in navigation, ownership or evidence.</p>`,
    },
  ],
};
