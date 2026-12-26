import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPosts } from "../lib/content";
import { site } from "../site.config";

export const GET: APIRoute = async (context) =>
  rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/blog/${id}/`,
    })),
  });
