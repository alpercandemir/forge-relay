export default {
  id: "principles",
  icon: "handoff",
  title: "Engineering principles",
  href: "principles/",
  group: "Getting started",
  description: "Translate an organizational promise into a project contract, an independent check and an owned exception.",
  intro: "An engineering principle should help someone make a decision. Consider a team adding a column to a warehouse export. The edit takes a line of code. Whether it is safe depends on how another team reads the file.",
  sections: [
    {
      id: "name-the-promise",
      title: "Name the promise and who relies on it",
      summary: "Choose an expectation that applies across projects.",
      body() {
        return `<p><strong>Preserve behavior that supported consumers rely on, or agree on a migration with their owners.</strong> This gives an engineer or agent a reason to look beyond the exporter. Write down who produces the file, who reads it and which change the receiving team would notice. For a new dependency, the corresponding question is who will maintain it and what ongoing cost the team accepts. That decision needs an owner with context.</p>`;
      },
    },
    {
      id: "write-the-local-contract",
      title: "Write the contract where the dependency lives",
      summary: "Identify the behavior the project can actually guarantee.",
      body() {
        return `<p>In this example the inventory importer skips the header, reads the SKU and quantity from the first two positions and ignores later fields. Bin numbers are numeric, so a reordered file can parse successfully and still update stock by the wrong amount. The local contract preserves the meaning of the first two columns and permits extra trailing fields.</p>
<table class="manual-table"><caption>One illustrative row imported by the existing reader</caption><thead><tr><th scope="col">Export layout</th><th scope="col">Data row</th><th scope="col">Inventory result</th></tr></thead><tbody>
<tr><th scope="row">Existing SKU, quantity</th><td><code>P17,12</code></td><td>Records 12 units of P17</td></tr>
<tr><th scope="row">Append bin</th><td><code>P17,12,4</code></td><td>Records 12 units of P17</td></tr>
<tr><th scope="row">Insert bin second</th><td><code>P17,4,12</code></td><td>Records 4 units of P17</td></tr>
</tbody></table>`;
      },
    },
    {
      id: "enforce-the-contract",
      title: "Check the result with the receiving team’s reader",
      summary: "Run an independent, repeatable observation at the boundary.",
      body() {
        return `<p>Generate a candidate file and feed it to the supported importer using a temporary inventory. Assert that the resulting SKU is P17 and its quantity is 12. Run the inserted-column example once to show that the check detects the failure. Keep the input and expected result versioned together.</p>
<p>The receiving team owns the expected behavior. Have its owner review changes to the compatibility check, its fixture or the policy that runs it. A builder can propose a revised contract. It needs independent review before a new expectation can authorize the change that introduced it.</p>`;
      },
    },
    {
      id: "manage-exceptions",
      title: "Give exceptions an owner and an end condition",
      summary: "Make deliberate changes possible and remove rules with little value.",
      body(base) {
        return `<p>If one partner requires the bin in position two, the export owner can offer that partner a separate layout. Record the consumer, the person accepting the exception, the migration window and the fallback file. Retire the old layout once its owners confirm migration and usage records show the old readers have stopped.</p>
<p>Review the cost of the rule too. If a blanket check has blocked compatible trailing columns, inspect those failures with the importer owner. Replace exact header matching with the reader check once it catches the known reorder and passes the compatible append. Keep the reason and evidence with the contract.</p>
<p><a href="${base}project-layout/">See where to keep project contracts and checks.</a></p>`;
      },
    },
  ],
};
