# IFRS 18 Readiness

A small practice website that helps a finance team in Pakistan prepare for the move from
**IAS 1** to **IFRS 18 Presentation and Disclosure in Financial Statements**.

> Practice site for learning only. It is not professional advice.

## What is on the site

| Page | What it shows |
| --- | --- |
| **Home** | What IFRS 18 is, plus four key facts: when it was issued, when it takes effect, what it replaces and how it is applied. |
| **What changes** | The five main changes, each in two or three plain sentences. |
| **Your dates** | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** | Eight transition tasks you can tick, with a count of tasks done. |

Every fact comes from the IFRS Foundation's own pages. Each page ends with a **Sources** list,
and each fact carries a tag such as `[S4 p.15]` (source S4, page 15). The full list of sources
is in `lib/sources.ts`.

**Privacy:** the site has no database, no sign-in and no secrets, and it sends no data anywhere.
Checklist ticks are saved only in the browser of the person using it, so each person sees only
their own ticks.

## How to run it on your computer

1. Install **Node.js** (the "LTS" version) from https://nodejs.org.
2. Open a terminal in this folder. In GitHub Desktop, choose **Repository → Open in Terminal**.
3. Install the building blocks. You only need to do this once, or again after they change:

   ```bash
   npm install
   ```

4. Start the site:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser. To stop the site, press `Ctrl + C` in the terminal.

Two checks to run before you publish:

```bash
npm run lint
```

Checks the code for mistakes.

```bash
npm run build
```

Builds the site the same way Vercel will. If this works on your computer, it should work on
Vercel too.

## How to change the colours

All colours are kept in **one place**: the `:root` block at the top of `app/globals.css`. No
other file contains a colour, so changing a value there changes it everywhere on the site.

| Name | What it colours | Starting value |
| --- | --- | --- |
| `--brand` | Main colour: header, headings, buttons, links | `#14532d` (dark green) |
| `--brand-dark` | Darker shade for hover and keyboard focus | `#0b3a1f` |
| `--brand-light` | Pale tint for ticked tasks and note boxes | `#e8f3ec` |
| `--on-brand` | Text on top of the main colour | `#ffffff` (white) |
| `--background` | Page background | `#ffffff` |
| `--surface` | Background of cards and the footer | `#f6f8f7` |
| `--border` | Thin lines around cards | `#cfdcd4` |
| `--text` | Normal text | `#1a1a1a` |
| `--text-muted` | Quieter text such as source notes | `#4d5a52` |

To try a navy theme, for example, change `--brand` to `#1e3a8a`, `--brand-dark` to `#172554`
and `--brand-light` to `#e6ecf8`. Save the file and the browser updates while `npm run dev` is
running. Keep text dark on light backgrounds so the site stays readable on a phone.

## Where things are

| File or folder | What it holds |
| --- | --- |
| `app/globals.css` | Colours (top) and layout styles |
| `app/layout.tsx` | The frame around every page: header, page, footer |
| `app/page.tsx` | Home page |
| `app/what-changes/page.tsx` | What changes page |
| `app/your-dates/page.tsx` and `components/DatesCalculator.tsx` | Your dates page and its date calculations |
| `app/checklist/page.tsx` and `components/Checklist.tsx` | Checklist page and its eight tasks |
| `components/Header.tsx`, `components/Footer.tsx` | Menu and footer note |
| `lib/sources.ts` | The IFRS Foundation pages used as sources |

## Publishing on Vercel

1. Commit and push this folder to GitHub with GitHub Desktop.
2. On https://vercel.com, choose **Add New → Project** and import this GitHub repository.
3. Keep the settings Vercel suggests (it detects Next.js) and click **Deploy**. No environment
   variables are needed.

## Sources

- [S1] IFRS 18 standard page: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/
- [S2] IFRS 18 supporting material: https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html
- [S3] IFRS 18 key terms: https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/key-terms.html
- [S4] Project Summary, April 2024 (PDF): https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf
- [S5] IFRS 18 on one page, April 2024 (PDF): https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf
