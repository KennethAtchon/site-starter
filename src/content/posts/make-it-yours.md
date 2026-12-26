---
title: Give your site its own look
description: Change six colours and a font first. Then take it as far as you like.
date: 2026-12-19
sample: true
---

The starter's look is a clean placeholder. Your site should look like its subject.

## Start with the colours

They're at the top of `src/styles/global.css`. Each one has a light and a dark value.

```css
:root {
  --ground: light-dark(#ffffff, #0b0b0c);
  --ink: light-dark(#18181b, #f0f0f2);
  --accent: light-dark(#1557ff, #84a5ff);
}
```

Change `--ground` and `--accent`, and every button, panel and link follows.

## Pick a font

Fonts are in `astro.config.ts`. Any family on Fontsource works, and it's served from your own site. Change the one in `src/lib/share-image.ts` too, so share images match.

## Match the small things

Give `public/favicon.svg` your own mark, and set the `share` colours in `src/site.config.ts`.

## Then rewrite the home page

`src/pages/index.astro` is meant to be replaced. Keep the parts that help, and delete `src/components/home/`.
