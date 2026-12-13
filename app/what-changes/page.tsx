import type { Metadata } from "next";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = { title: "What changes | IFRS 18 Readiness" };

// The five main changes. Each has a title, two or three plain sentences and a source tag.
const changes = [
  {
    title: "New categories and two new subtotals in profit or loss",
    text: [
      "Income and expenses are sorted into five categories: operating, investing, financing, income taxes and discontinued operations.",
      "Two subtotals become required: operating profit, and profit before financing and income taxes.",
      "Companies whose main business is investing or lending, such as banks and insurers, classify some of these items differently.",
    ],
    source: "S4 p.5–8, S5",
  },
  {
    title: "Disclosure of management-defined performance measures (MPMs)",
    text: [
      "An MPM is a subtotal of income and expenses, such as 'adjusted profit', that a company uses in public communications like press releases and investor presentations to show management's view of performance.",
      "Companies must explain these measures in a single note, including a reconciliation to the nearest IFRS subtotal with the tax and non-controlling interest effect of each reconciling item.",
    ],
    source: "S3, S4 p.9–11",
  },
  {
    title: "Clearer rules for grouping information",
    text: [
      "IFRS 18 gives principles for when to combine items (aggregation) and when to show them separately (disaggregation).",
      "Items with similar characteristics are grouped and items with different characteristics are split, so material information is not hidden.",
      "These rules apply to all the primary statements and the notes, including items labelled 'other'.",
    ],
    source: "S4 p.12–13, S5",
  },
  {
    title: "Operating expenses by nature or by function",
    text: [
      "Expenses in the operating category are presented by nature (for example salaries, raw materials), by function (for example cost of sales, administration), or a mix, whichever gives the most useful summary.",
      "A company that presents by function must disclose in the notes the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs within each operating line.",
    ],
    source: "S4 p.13",
  },
  {
    title: "Limited changes to the statement of cash flows",
    text: [
      "Operating profit becomes the starting point for operating cash flows under the indirect method.",
      "For most companies the choices for interest and dividends are removed: interest and dividends paid generally go in financing, and interest and dividends received generally go in investing.",
    ],
    source: "S4 p.14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p>
        The five main changes from IAS 1 to IFRS 18, in plain words. The balance sheet, the
        statement of comprehensive income and the statement of changes in equity see little or no
        change. <span className="source-ref">[S4 p.3, S5]</span>
      </p>

      <div className="card-grid">
        {changes.map((change, index) => (
          <section className="card" key={change.title}>
            <h3>
              <span className="number">{index + 1}</span>
              {change.title}
            </h3>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <p className="source-ref">[{change.source}]</p>
          </section>
        ))}
      </div>

      <p className="note">
        IFRS 18 also brings smaller changes to other standards, for example IAS 33 (extra earnings
        per share figures may use only an IFRS 18 total or subtotal, or an MPM) and IAS 34 (MPM disclosures in interim reports).{" "}
        <span className="source-ref">[S4 p.14]</span>
      </p>

      <SourceList ids={["S3", "S4", "S5"]} />
    </>
  );
}
