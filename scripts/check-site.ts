/**
 * Reads the built site in dist/ and reports problems a build doesn't catch.
 * --ship also fails on sample content and the example address.
 * Passing means these faults are absent. It says nothing about whether the site is good: look at it.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Glob } from "bun";
import { site } from "../src/site.config";

const ship = process.argv.includes("--ship");
const dist = join(import.meta.dir, "../dist");
const errors: string[] = [];
const notes: string[] = [];
if (!existsSync(dist)) {
  console.error("No dist/ folder. Run `bun run build` first.");
  process.exit(1);
}

const resolves = (path: string) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]!);
  if (clean === "" || clean === "/") return true;
  const base = join(dist, clean);
  return /\.[a-z0-9]+$/i.test(clean) ? existsSync(base) : existsSync(join(base, "index.html")) || existsSync(`${base}.html`);
};

let pages = 0;
for (const file of new Glob("**/*.html").scanSync(dist)) {
  pages++;
  const fail = (message: string): void => void errors.push(`${file}: ${message}`);
  const seen = { h1: 0, title: "", description: "", ids: new Set<string>(), anchors: [] as string[] };
  const link = (value: string | null, what: string): void => {
    if (!value) fail(`${what} is empty`);
    else if (value.startsWith("#")) seen.anchors.push(value.slice(1));
    else if (value.startsWith("/") && !value.startsWith("//") && !resolves(value)) fail(`${what} points to a missing page or file: ${value}`);
  };
  const rewriter = new HTMLRewriter()
    .on("head > title", { text: (t) => void (seen.title += t.text) })
    .on('meta[name="description"]', { element: (e) => void (seen.description = e.getAttribute("content") ?? "") })
    .on('meta[property="og:image"]', { element: (e) => link(new URL(e.getAttribute("content")!).pathname, "share image") })
    .on("[id]", { element: (e) => void seen.ids.add(e.getAttribute("id")!) })
    .on("h1", { element: () => void seen.h1++ })
    .on("a[href]", { element: (e) => link(e.getAttribute("href"), "link") })
    .on("img", {
      element: (e) => {
        if (e.getAttribute("alt") === null) fail(`image without alt text: ${e.getAttribute("src")}`);
        link(e.getAttribute("src"), "image");
      },
    });
  await rewriter.transform(new Response(readFileSync(join(dist, file)))).text();
  if (!seen.title.trim()) fail("no <title>");
  if (!seen.description.trim()) fail("no meta description");
  if (seen.h1 !== 1) fail(`${seen.h1} h1 headings, expected 1`);
  for (const id of seen.anchors) if (id && !seen.ids.has(id)) fail(`link to #${id}, which isn't on the page`);
}

if (ship) {
  const root = join(import.meta.dir, "..");
  if (new URL(site.url).hostname.endsWith("example.com")) errors.push("src/site.config.ts: url is still example.com");
  for (const file of new Glob("src/content/**/*.md").scanSync(root)) {
    const front = readFileSync(join(root, file), "utf8").split("---")[1] ?? "";
    if (/^sample:\s*true/m.test(front) && !/^draft:\s*true/m.test(front)) errors.push(`${file}: sample content is still published`);
  }
  const listings = join(root, "src/data/listings.json");
  if (existsSync(listings)) {
    const samples = JSON.parse(readFileSync(listings, "utf8")).filter((l: { sample?: boolean; draft?: boolean }) => l.sample && !l.draft);
    if (samples.length) errors.push(`src/data/listings.json: ${samples.length} sample listings are still published`);
  }
  if (!site.signup.action) notes.push("Email signup is off: signup.action is empty in src/site.config.ts.");
  if (!site.analytics.cloudflareToken) notes.push("Analytics is off: analytics.cloudflareToken is empty in src/site.config.ts.");
}

for (const note of notes) console.log(`note   ${note}`);
for (const error of errors) console.error(`error  ${error}`);
console.log(errors.length ? `${errors.length} problems in ${pages} pages.` : `${pages} pages checked, no broken links or missing basics.`);
process.exit(errors.length ? 1 : 0);
