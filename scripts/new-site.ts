/** bun run new <folder> --name "My Site" [--url https://mysite.com] */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { $ } from "bun";

const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  allowPositionals: true,
  options: { name: { type: "string" }, url: { type: "string" } },
});
const [folder] = positionals;
if (!folder || !values.name) {
  console.error('Usage: bun run new ../my-site --name "My Site" [--url https://mysite.com]');
  process.exit(1);
}
const url = values.url?.replace(/\/$/, "");
if (url && !/^https:\/\/[^/]+$/.test(url)) {
  console.error("--url should look like https://mysite.com");
  process.exit(1);
}

const from = resolve(import.meta.dir, "..");
const to = resolve(folder);
if (!relative(from, to).startsWith("..")) {
  console.error("Pick a folder outside the starter, such as ../my-site.");
  process.exit(1);
}
if (existsSync(to) && readdirSync(to).length > 0) {
  console.error(`${to} already has files in it. Pick an empty or new folder.`);
  process.exit(1);
}

const skip = new Set([".git", "node_modules", "dist", ".astro", ".wrangler", ".screens", ".DS_Store"]);
mkdirSync(to, { recursive: true });
cpSync(from, to, {
  recursive: true,
  filter: (path) => !skip.has(basename(path)) && !/^\.env(\.(?!example$)|$)/.test(basename(path)),
});
rmSync(join(to, "scripts/new-site.ts"));
rmSync(join(to, "docs"), { recursive: true, force: true });
// Keeps the MIT notice for the code you copied without licensing your site under it.
renameSync(join(to, "LICENSE"), join(to, "LICENSE.site-starter"));

const slug = basename(to).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
const edit = (file: string, change: (text: string) => string) => {
  const path = join(to, file);
  const before = readFileSync(path, "utf8");
  const after = change(before);
  if (after === before) throw new Error(`${file} wasn't changed. Its format may have moved on from scripts/new-site.ts.`);
  writeFileSync(path, after);
};
edit("package.json", (text) => {
  const pkg = JSON.parse(text);
  pkg.name = slug;
  delete pkg.license;
  delete pkg.scripts.new;
  return `${JSON.stringify(pkg, null, 2)}\n`;
});
edit("wrangler.jsonc", (text) => text.replace('"name": "site-starter"', () => `"name": ${JSON.stringify(slug)}`));
edit("src/site.config.ts", (text) => {
  const named = text.replace('name: "Site Starter"', () => `name: ${JSON.stringify(values.name)}`);
  // The starter links to its own repository. Yours shouldn't.
  const own = named.replace(/social: \[.*\],/, "social: [],");
  return url ? own.replace('url: "https://example.com"', () => `url: ${JSON.stringify(url)}`) : own;
});
edit("src/pages/index.astro", (text) => text.replace(/\n *<a href="https:\/\/github\.com[^\n]*View on GitHub<\/a>/, ""));
writeFileSync(
  join(to, "README.md"),
  `# ${values.name}\n\nBuilt from site-starter. What the site is for: [BRIEF.md](BRIEF.md). How to work on it: [AGENTS.md](AGENTS.md).\n\n\`\`\`bash\nbun dev\nbun run ship-check\n\`\`\`\n`,
);

await $`git init -q -b main`.cwd(to);
await $`bun install`.cwd(to);
console.log(`\nReady: ${to}\nNext: fill in BRIEF.md, then ask your agent to build the site in it.`);
