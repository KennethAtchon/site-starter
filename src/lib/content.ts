import { getCollection } from "astro:content";

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getProducts = async () =>
  (await getCollection("products", visible)).sort((a, b) => a.data.order - b.data.order);

export const getPosts = async () =>
  (await getCollection("posts", visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const getListings = async () =>
  (await getCollection("listings", visible)).sort((a, b) => a.data.name.localeCompare(b.data.name));

export const formatPrice = (price?: number) =>
  price === undefined ? undefined : price === 0 ? "Free" : `$${price}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
