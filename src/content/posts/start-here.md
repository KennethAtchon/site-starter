---
title: Start a new site from this one
description: The five steps from an empty folder to a site you can publish.
date: 2026-12-26
sample: true
---

1. Run `bun run new ../my-site --name "My Site"`. It copies the starter, sets the name and starts a fresh Git history.
2. Fill in `BRIEF.md`. It's one page: who the site is for, the one thing a visitor should do, the real facts, and the look.
3. Ask your coding agent to build the site in `BRIEF.md`. `AGENTS.md` tells it how.
4. Look at the site yourself with `bun dev`, on a phone width too.
5. Run `bun run ship-check`. It fails while sample content, dead links or the example address are still there.
