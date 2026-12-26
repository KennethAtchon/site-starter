import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import satori from "satori";
import { site } from "../site.config";

// Share images read the font files straight from the @fontsource package.
const font = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/inter-tight/files/inter-tight-latin-${weight}-normal.woff2`));

const { Resvg } = createRequire(import.meta.url)("@resvg/resvg-js") as typeof import("@resvg/resvg-js");

const box = (style: Record<string, unknown>, children: unknown) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

/** 1200x630 PNG: the page title, large, with the site name under it. */
export async function shareImage(title: string) {
  const [regular, bold] = await Promise.all([font(500), font(600)]);
  const { background, ink } = site.share;
  const tree = box(
    { width: 1200, height: 630, boxSizing: "border-box", padding: 72, flexDirection: "column", justifyContent: "space-between", background, color: ink },
    [
      box({ width: 1000, fontSize: title.length > 50 ? 76 : 100, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.02em" }, title),
      box({ width: 1000, fontSize: 36, fontWeight: 500 }, site.name),
    ],
  );
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Inter Tight", data: regular, weight: 500 },
      { name: "Inter Tight", data: bold, weight: 600 },
    ],
  });
  return new Resvg(svg).render().asPng();
}
