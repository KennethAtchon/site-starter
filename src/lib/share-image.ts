import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import satori from "satori";
import { site } from "../site.config";

// Share images read the font files straight from the @fontsource package.
const font = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/geist/files/geist-latin-${weight}-normal.woff2`));

const { Resvg } = createRequire(import.meta.url)("@resvg/resvg-js") as typeof import("@resvg/resvg-js");

const box = (style: Record<string, unknown>, children: unknown) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

/** 1200x630 PNG: the page title, large, with the site's name under it. */
export async function shareImage(title: string) {
  const [regular, bold] = await Promise.all([font(500), font(600)]);
  const { background, ink, accent } = site.share;
  const tree = box({ width: 1200, height: 630, boxSizing: "border-box", padding: 76, flexDirection: "column", justifyContent: "space-between", background, color: ink }, [
    box({ width: 1000, fontSize: title.length > 60 ? 68 : 92, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.045em" }, title),
    box({ width: 1048, alignItems: "center", fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }, [box({ width: 30, height: 30, marginRight: 18, borderRadius: 9, background: accent }, ""), box({}, site.name)]),
  ]);
  const svg = await satori(tree as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: [{ name: "Geist", data: regular, weight: 500 }, { name: "Geist", data: bold, weight: 600 }] });
  return new Resvg(svg).render().asPng();
}
