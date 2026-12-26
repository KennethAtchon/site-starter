import { useEffect, useRef, useState } from "react";

export interface Listing { id: string; name: string; summary: string; href: string; tags: string[] }

/** Rendered to HTML when the site is built, so every listing is readable without JavaScript. The filter wakes up after. */
export default function DirectoryList({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const box = useRef<HTMLInputElement>(null);
  const tags = [...new Set(listings.flatMap((l) => l.tags))].sort();
  const q = query.trim().toLowerCase();
  const shown = listings.filter((l) => (!tag || l.tags.includes(tag)) && (!q || `${l.name} ${l.summary} ${l.tags.join(" ")}`.toLowerCase().includes(q)));

  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      e.preventDefault();
      box.current?.focus();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <div className="relative grow basis-64 sm:max-w-sm">
          <svg className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M9 4a5 5 0 1 0 0 10A5 5 0 0 0 9 4Zm3.8 8.8L16 16" /></svg>
          <input ref={box} type="search" aria-label="Search the directory" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} className="field pr-11 pl-10 [&::-webkit-search-cancel-button]:hidden" />
          <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md px-1.5 font-sans text-[0.8125rem] text-muted shadow-[0_0_0_1px_var(--line)] max-sm:hidden">/</kbd>
        </div>
        <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-1.5">
          {["", ...tags].map((t) => (
            <button type="button" key={t} aria-pressed={tag === t} onClick={() => setTag(t)} className="h-11 cursor-pointer rounded-full px-4 text-[0.875rem] text-muted shadow-[inset_0_0_0_1px_var(--line)] transition-colors first-letter:uppercase hover:text-ink aria-pressed:bg-ink aria-pressed:text-ground aria-pressed:shadow-none sm:h-9 sm:px-3.5">{t || "All"}</button>
          ))}
        </div>
        <p className="ml-auto text-[0.875rem] text-muted tabular-nums max-md:hidden" aria-live="polite">{shown.length} of {listings.length}</p>
      </div>
      <ul className="-mx-5 mt-8">
        {shown.map((l) => (
          <li key={l.id} className="relative before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-line last:after:absolute last:after:inset-x-5 last:after:bottom-0 last:after:h-px last:after:bg-line">
            <a href={l.href} className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-4 rounded-2xl px-5 py-4 transition-colors hover:bg-subtle">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-subtle text-[0.9375rem] font-semibold shadow-[inset_0_0_0_1px_var(--line)] group-hover:bg-raised">{l.name[0]}</span>
              <span><span className="block font-medium tracking-[-0.012em]">{l.name}</span><span className="block text-[0.9375rem] text-muted">{l.summary}</span></span>
              <span className="flex items-center gap-3 text-[0.875rem] text-muted"><span className="max-sm:hidden">{l.tags.join(", ")}</span><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 13 14 6M8 6h6v6" /></svg></span>
            </a>
          </li>
        ))}
      </ul>
      {!shown.length && (
        <div className="rounded-2xl bg-subtle px-6 py-14 text-center">
          <p className="subheading">Nothing matches</p>
          <button type="button" onClick={() => { setQuery(""); setTag(""); }} className="button button-quiet button-small mt-4">Clear the filters</button>
        </div>
      )}
    </div>
  );
}
