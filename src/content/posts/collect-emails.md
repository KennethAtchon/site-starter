---
title: Collect email addresses
description: Connect the signup form to your newsletter tool. It takes one line.
date: 2026-12-12
sample: true
---

The form stays hidden until you connect it, so nobody signs up to nothing.

## Connect it

Any tool that accepts a plain HTML form works. In `src/site.config.ts`, set `signup.action` to the address your tool gives you.

```ts
signup: {
  action: "https://buttondown.com/api/emails/embed-subscribe/your-name",
  hidden: { embed: "1" },
}
```

## See where people came from

Each form sends a tag with the page it was on, such as `home` or `product-orbit`. Look for it beside each new subscriber.
