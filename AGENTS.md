# Building a site here

Static website: Astro 7, Tailwind 4, React for interactive parts, Cloudflare hosting. Read `BRIEF.md` first.
If it's empty, get the answers from the owner before designing anything.

## Order of work
1. `src/site.config.ts`: name, address, description, nav, social links.
2. Delete what the brief doesn't need. For the directory that means `src/pages/directory/`, `DirectoryList.tsx`,
   the `listings` collection, `getListings`, `src/data/listings.json` and its nav link.
3. Real content in `src/content/`. Remove every entry marked `sample: true`.
4. The look: tokens in `src/styles/global.css`, the font in `astro.config.ts`, then the page layouts.
   Update `share` colours in the config and `public/favicon.svg` to match.
5. Look at every page at 390px and 1280px wide, and fix what you see.
6. `bun run ship-check`.

## Where things are
| To change | Edit |
| --- | --- |
| Name, nav, signup, analytics | `src/site.config.ts` |
| A product, post or listing | `src/content/products/*.md`, `src/content/posts/*.md`, `src/data/listings.json` |
| Which fields content can have | `src/content.config.ts` |
| Page titles, share tags, schema | props on `src/layouts/Base.astro` |
| Share images | `src/lib/share-image.ts` (uses the `@fontsource` package, so change its font too) |
| Hosting | `wrangler.jsonc` |

## Rules
- **The plumbing is shared. The design isn't.** The default look is a placeholder. Every site gets its own colours,
  type, layout and home page, taken from its subject. Rewrite `index.astro` freely.
- **Nothing made up.** No invented reviews, customer counts, results or logos. Prices and claims match their source.
- Write pages as `.astro`. Use a React component only when something changes after load, with `client:visible`
  unless it's needed right away.
- Pictures go in `src/assets/` and through `<Image>` from `astro:assets`, so they're resized. Give them alt text.
- No secrets in this repo. Everything here ends up public.
- Astro 7 drops the space between inline elements on separate lines. Add `{" "}` where you need one.
- `ship-check` finds broken links and leftovers. It can't tell you the site is good. Only looking can.
- Deploying makes the site public. Only do it when the owner says so.
