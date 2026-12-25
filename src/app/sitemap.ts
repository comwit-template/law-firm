import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { firmForMetadata } from "@/lib/firm-metadata";
import { config } from "@/server/config";

const PAGES = ["/", "/practice", "/people", "/fees", "/columns", "/about", "/consult", "/location"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = config.SITE_URL;
  if (!base) return [];
  const api = firmForMetadata();
  const [{ practices, people }, columns] = await Promise.all([api.findDirectory(), api.findColumns({}, { page: 1, limit: 50 })]);
  return [
    ...PAGES,
    ...practices.map(({ id }) => `/practice/${id}`),
    ...people.map(({ id }) => `/people/${id}`),
    ...columns.items.map(({ id }) => `/columns/${id}`),
  ].map((path) => ({ url: new URL(path, base).href, changeFrequency: "weekly" }));
}
