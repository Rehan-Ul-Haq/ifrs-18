import type { Metadata } from "next";
import DatesCalculator from "@/components/DatesCalculator";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = { title: "Your dates | IFRS 18 Readiness" };

export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p>
        IFRS 18 applies to annual reporting periods <strong>beginning on or after 1 January 2027</strong>.{" "}
        <span className="source-ref">[S1]</span> It is applied retrospectively, so the prior
        year&rsquo;s comparative figures are restated. <span className="source-ref">[S4 p.15]</span>{" "}
        Pick the month your financial year ends to see your dates.
      </p>

      <DatesCalculator />

      <p className="note">
        <strong>Assumptions:</strong> your financial year is 12 months long and ends on the last day
        of a month, and you do not choose to apply IFRS 18 early (early application is permitted).{" "}
        <span className="source-ref">[S1]</span> When IFRS 18 becomes required in Pakistan depends on
        local adoption, so check the position with your regulator.
      </p>

      <SourceList ids={["S1", "S4"]} />
    </>
  );
}
