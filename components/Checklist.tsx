"use client";
// "use client" means this part runs in the browser.
// The ticks are saved only in this browser (localStorage).
// Nothing is sent to any server.

import { useEffect, useState } from "react";

// The eight transition tasks. Each has a source tag (see lib/sources.ts).
const tasks = [
  {
    text: "Map every line of the statement of profit or loss to one of the five categories: operating, investing, financing, income taxes or discontinued operations.",
    source: "S4 p.5–7",
  },
  {
    text: "Assess whether the company invests in assets or provides financing to customers as a main business activity, as this changes how some items are classified.",
    source: "S3, S4 p.8",
  },
  {
    text: "Add the two required subtotals, operating profit and profit before financing and income taxes, to the reporting pack and chart of accounts mapping.",
    source: "S4 p.5",
  },
  {
    text: "List the performance measures used in press releases, investor presentations and management commentary, and identify which are management-defined performance measures.",
    source: "S3, S4 p.10",
  },
  {
    text: "Draft the single MPM note, with a reconciliation to the nearest IFRS subtotal and the tax and non-controlling interest effect of each item.",
    source: "S4 p.11",
  },
  {
    text: "Decide whether to present operating expenses by nature, by function or both; if by function, collect depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line.",
    source: "S4 p.13",
  },
  {
    text: "Update the statement of cash flows: start the indirect method from operating profit and reclassify interest and dividends.",
    source: "S4 p.14",
  },
  {
    text: "Restate the comparative year under IFRS 18 and plan the first-year interim reports under IFRS 18.",
    source: "S4 p.15",
  },
];

// The name under which the ticks are saved in the browser.
const STORAGE_KEY = "ifrs18-checklist";

export default function Checklist() {
  // One true/false value per task: true means ticked.
  const [done, setDone] = useState<boolean[]>(() => tasks.map(() => false));
  // Becomes true once the saved ticks have been read, so we do not overwrite them.
  const [loaded, setLoaded] = useState(false);

  // When the page opens, read any ticks saved earlier in this browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- reading saved ticks once, after the page opens
          setDone(tasks.map((_, index) => parsed[index] === true));
        }
      }
    } catch {
      // If the saved data cannot be read, start with nothing ticked.
    }
    setLoaded(true);
  }, []);

  // Whenever a tick changes, save the ticks in this browser.
  useEffect(() => {
    if (loaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    }
  }, [done, loaded]);

  function toggle(index: number) {
    setDone((current) => current.map((value, i) => (i === index ? !value : value)));
  }

  function clearAll() {
    setDone(tasks.map(() => false));
  }

  const doneCount = done.filter(Boolean).length;

  return (
    <>
      <p className="progress" aria-live="polite">
        {doneCount} of {tasks.length} tasks done
      </p>

      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={task.text} className={done[index] ? "task done" : "task"}>
            <label>
              <input
                type="checkbox"
                checked={done[index]}
                onChange={() => toggle(index)}
              />
              <span>
                <span className="task-text">{task.text}</span>{" "}
                <span className="source-ref">[{task.source}]</span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <button type="button" className="button" onClick={clearAll}>
        Clear all ticks
      </button>
    </>
  );
}
