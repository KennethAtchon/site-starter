# site-starter

A website starter for people who build with coding agents. Write a one-page brief, hand it to your agent, and get a fast static site with the boring parts already done.

![The home page, with a brief beside the coffee shop site made from it](docs/home.png)

**Included**
- A clean design to start from, in light and dark, that works by keyboard and on a phone
- Pages for products, a blog and a searchable directory. Delete the ones you don't need.
- Buy buttons that go to any checkout link (Gumroad, Stripe Payment Links)
- Email signup that works with any provider that accepts an HTML form
- Titles, descriptions, sitemap, RSS, structured data and a share image for every product and post
- `AGENTS.md`, which tells the agent how to build a site here and what not to make up
- `ship-check`, which stops you publishing with sample content or broken links

**Not included:** logins, a database or a dashboard. Use an app framework for those.

## Start a site

You need [Bun](https://bun.sh) 1.4+ and Node 22.23.4+.

```bash
bun install
bun run new ../my-site --name "My Site"
```

Then, in the new folder:

1. Fill in `BRIEF.md`.
2. Ask your agent: "Build the site in BRIEF.md."
3. Look at it with `bun dev`.

## Commands

| Command | What it does |
| --- | --- |
| `bun dev` | Runs the site locally |
| `bun run check` | Type check, build, and look for broken links |
| `bun run ship-check` | The same, and fails on sample content or the example address |
| `bun run deploy` | Runs `ship-check`, then publishes to Cloudflare. Sign in once with `bunx wrangler login` |

## Built with

[Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), [React](https://react.dev) for interactive parts only, and [Cloudflare](https://developers.cloudflare.com/workers/static-assets/) for hosting. Any static host works: the finished site is the `dist/` folder.

MIT licensed.
