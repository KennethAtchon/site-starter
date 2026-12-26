import { useState } from "react";

export interface Listing {
  id: string;
  name: string;
  summary: string;
  href: string;
  tags: string[];
}

/** Rendered to HTML at build time, so every listing is readable without JavaScript. The filter wakes up after. */
export default function DirectoryList({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const tags = [...new Set(listings.flatMap((l) => l.tags))].sort();
  const q = query.trim().toLowerCase();
  const shown = listings.filter(
    (l) => (!tag || l.tags.includes(tag)) && (!q || `${l.name} ${l.summary} ${l.tags.join(" ")}`.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <label className="grow basis-60 font-medium">
          Search
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="mt-1 block min-h-11 w-full border border-ink bg-panel px-3 font-normal" />
        </label>
        <label className="basis-48 font-medium">
          Tag
          <select value={tag} onChange={(e) => setTag(e.target.value)} className="mt-1 block min-h-11 w-full border border-ink bg-panel px-3 font-normal">
            <option value="">All tags</option>
            {tags.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <p className="py-4 text-sm" aria-live="polite">{shown.length} of {listings.length} shown</p>
      <ul>
        {shown.map((l) => (
          <li key={l.id} className="grid gap-x-8 gap-y-1 border-t border-ink py-5 md:grid-cols-[1fr_1.6fr_auto]">
            <h2 className="text-xl"><a href={l.href} className="underline underline-offset-4">{l.name}</a></h2>
            <p>{l.summary}</p>
            <p className="text-sm text-muted">{l.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="border-t border-ink py-8">Nothing matches. Try a shorter search or another tag.</p>}
    </div>
  );
}
