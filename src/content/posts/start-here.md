---
title: Start a new site in five steps
description: From an empty folder to a site you can publish.
date: 2026-12-26
sample: true
---

You need [Bun](https://bun.sh) and Node. Everything else comes with the starter.

## Make your copy

Run this from the starter's folder. It copies the files, sets the name and starts a fresh Git history.

```bash
bun run new ../my-site --name "My Site"
```

## Write the brief

Open `BRIEF.md`. It's one page: who the site is for, the one thing a visitor should do, the real facts, and the look. Short answers are fine.

## Hand it to your agent

Ask your coding agent to build the site in `BRIEF.md`. `AGENTS.md` tells it where everything is, and what it mustn't make up.

## Look at it yourself

Run `bun dev` and open the site. Check it on your phone too. No tool can tell you whether it's any good, so this step matters most.

## Check it, then ship it

```bash
bun run ship-check
```

It fails while there's sample content, dead links or the example address still in place. When it passes, you're ready to publish.
