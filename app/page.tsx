import Link from "next/link";
import SourceList from "@/components/SourceList";

// The four key facts shown as cards. Each one has a source tag (see lib/sources.ts).
const keyFacts = [
  {
    label: "Issued",
    value: "9 April 2024",
    detail: "Issued by the International Accounting Standards Board (IASB).",
    source: "S2",
  },
  {
    label: "Effective date",
    value: "Years beginning on or after 1 January 2027",
    detail: "Applies to annual reporting periods starting on or after that date. A company may choose to apply it earlier.",
    source: "S1",
  },
  {
    label: "What it replaces",
    value: "IAS 1 Presentation of Financial Statements",
    detail: "Parts of IAS 1 that did not change were carried into IFRS 18 or moved to other standards such as IAS 8 and IFRS 7.",
    source: "S1, S4 p.2",
  },
  {
    label: "How it is applied",
    value: "Retrospectively, under IAS 8",
    detail: "The comparative figures for the prior year are restated, and interim financial statements in the first year must also follow IFRS 18.",
    source: "S4 p.15",
  },
];

export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p>
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new standard
        on how companies present and disclose information in their financial statements. It
        focuses most on the statement of profit or loss, with the aim of making performance
        easier to compare between companies. <span className="source-ref">[S4 p.2]</span>
      </p>
      <p>
        It changes how results are <strong>presented and disclosed</strong>, not how they are{" "}
        <strong>measured</strong>, and it affects companies in all industries.{" "}
        <span className="source-ref">[S4 p.2]</span>
      </p>

      <h2>Four key facts</h2>
      <div className="card-grid two-columns">
        {keyFacts.map((fact) => (
          <div className="card" key={fact.label}>
            <p className="card-label">{fact.label}</p>
            <p className="card-value">{fact.value}</p>
            <p>
              {fact.detail} <span className="source-ref">[{fact.source}]</span>
            </p>
          </div>
        ))}
      </div>

      <h2>Use this site</h2>
      <ul>
        <li>
          <Link href="/what-changes">What changes</Link>: the five main changes in plain words.
        </li>
        <li>
          <Link href="/your-dates">Your dates</Link>: pick your year-end and see your first IFRS 18
          year and the comparative year to restate.
        </li>
        <li>
          <Link href="/checklist">Checklist</Link>: eight transition tasks to tick off as your team
          completes them.
        </li>
      </ul>

      <SourceList ids={["S1", "S2", "S4"]} />
    </>
  );
}
