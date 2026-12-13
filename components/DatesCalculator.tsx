"use client";
// "use client" means this part runs in the browser, so it can react
// when the user picks a different month. Nothing is sent anywhere.

import { useState } from "react";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// IFRS 18 applies to years that BEGIN on or after 1 January 2027.
const EFFECTIVE_YEAR = 2027;

// Number of days in a month. monthIndex: 0 = January ... 11 = December.
function lastDayOf(year: number, monthIndex: number): number {
  // "Day 0 of next month" is the last day of this month.
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

// Writes a date the way people read it, e.g. "30 June 2028".
function formatDate(day: number, monthIndex: number, year: number): string {
  return `${day} ${monthNames[monthIndex]} ${year}`;
}

// Writes the last day of a month, e.g. "30 June 2028".
function monthEnd(monthIndex: number, year: number): string {
  return formatDate(lastDayOf(year, monthIndex), monthIndex, year);
}

// Works out the dates for a chosen year-end month.
// yearEndMonth: 0 = January ... 11 = December.
function workOutDates(yearEndMonth: number) {
  // The financial year starts the month after the year-end month.
  const startMonth = (yearEndMonth + 1) % 12;

  // The first year that begins on or after 1 January 2027 starts in 2027.
  // If it starts in January, it also ends in 2027 (December year-end).
  // Otherwise it ends in the following year, 2028.
  const startYear = EFFECTIVE_YEAR;
  const endYear = startMonth === 0 ? EFFECTIVE_YEAR : EFFECTIVE_YEAR + 1;

  // Quarter-ends inside the first year: 3, 6 and 9 months after it starts.
  const quarterEnds = [3, 6, 9].map((monthsIn) => {
    const totalMonths = startMonth + monthsIn - 1; // month in which the quarter ends
    const monthIndex = totalMonths % 12;
    const year = startYear + Math.floor(totalMonths / 12);
    return monthEnd(monthIndex, year);
  });

  return {
    firstYearStart: formatDate(1, startMonth, startYear),
    firstYearEnd: monthEnd(yearEndMonth, endYear),
    comparativeStart: formatDate(1, startMonth, startYear - 1),
    comparativeEnd: monthEnd(yearEndMonth, endYear - 1),
    quarterEnds,
  };
}

export default function DatesCalculator() {
  // June is chosen at first; the user can change it.
  const [yearEndMonth, setYearEndMonth] = useState(5);
  const dates = workOutDates(yearEndMonth);

  return (
    <>
      <label className="field-label" htmlFor="year-end-month">
        Your financial year ends in:
      </label>
      <select
        id="year-end-month"
        value={yearEndMonth}
        onChange={(event) => setYearEndMonth(Number(event.target.value))}
      >
        {monthNames.map((name, index) => (
          <option key={name} value={index}>
            {name}
          </option>
        ))}
      </select>

      <div className="results card-grid two-columns" aria-live="polite">
        <div className="card">
          <p className="card-label">Your first IFRS 18 year</p>
          <p className="card-value">
            {dates.firstYearStart} to {dates.firstYearEnd}
          </p>
          <p>
            Your first annual financial statements under IFRS 18 are for the year ending{" "}
            <strong>{dates.firstYearEnd}</strong>.
          </p>
        </div>
        <div className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="card-value">
            {dates.comparativeStart} to {dates.comparativeEnd}
          </p>
          <p>
            The figures for the year ended <strong>{dates.comparativeEnd}</strong> are shown again
            under IFRS 18 as comparatives.
          </p>
        </div>
      </div>

      <h2>Interim reports in your first IFRS 18 year</h2>
      <p>
        Interim financial statements in the first year must also follow IFRS 18. If you report
        quarterly, the quarters of your first IFRS 18 year end on:
      </p>
      <ul>
        {dates.quarterEnds.map((date) => (
          <li key={date}>{date}</li>
        ))}
      </ul>
    </>
  );
}
