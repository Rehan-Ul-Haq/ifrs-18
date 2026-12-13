import { sources } from "@/lib/sources";

// The "Sources" box shown at the bottom of a page.
// Pass the tags used on that page, for example ids={["S1", "S4"]}.
export default function SourceList({ ids }: { ids: string[] }) {
  const used = sources.filter((source) => ids.includes(source.id));

  return (
    <section className="sources" aria-labelledby="sources-heading">
      <h2 id="sources-heading">Sources</h2>
      <p>All facts on this page come from these IFRS Foundation pages:</p>
      <ol>
        {used.map((source) => (
          <li key={source.id}>
            <strong>[{source.id}]</strong> {source.title}.{" "}
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.url}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
