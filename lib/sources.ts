// The IFRS Foundation pages that every fact on this site comes from.
// Each fact on a page carries a short tag such as "[S4 p.15]",
// meaning source S4, page 15. To add a source, add a line here.

export type Source = {
  id: string; // short tag shown next to facts, e.g. "S1"
  title: string; // name of the page or document
  url: string; // web address on ifrs.org
};

export const sources: Source[] = [
  {
    id: "S1",
    title: "IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  {
    id: "S2",
    title: "IFRS 18 supporting material",
    url: "https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html",
  },
  {
    id: "S3",
    title: "IFRS 18 Key terms",
    url: "https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/key-terms.html",
  },
  {
    id: "S4",
    title: "Project Summary: IFRS 18 (April 2024, PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  {
    id: "S5",
    title: "IFRS 18 on one page (April 2024, PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
];
