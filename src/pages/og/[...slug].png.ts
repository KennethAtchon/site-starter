import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts, getProducts } from "../../lib/content";
import { shareImage } from "../../lib/share-image";
import { site } from "../../site.config";

export const getStaticPaths = (async () => [
  { params: { slug: "default" }, props: { title: site.description } },
  ...(await getProducts()).map((p) => ({ params: { slug: `products/${p.id}` }, props: { title: `${p.data.name}: ${p.data.tagline}` } })),
  ...(await getPosts()).map((p) => ({ params: { slug: `blog/${p.id}` }, props: { title: p.data.title } })),
]) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await shareImage(props.title as string)), { headers: { "Content-Type": "image/png" } });
