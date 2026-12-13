import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = { title: "Checklist | IFRS 18 Readiness" };

export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p>
        Eight tasks to prepare for IFRS 18. Tick each one when your team has finished it. Your ticks
        are saved only in this browser on this device. They are not sent anywhere, and colleagues
        will not see them.
      </p>

      <Checklist />

      <SourceList ids={["S3", "S4"]} />
    </>
  );
}
