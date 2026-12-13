import { getAllAlbums } from "@/lib/library";
import { sitemapFor } from "@ros/shared/seo";

export const revalidate = 3600;

const PATHS = [
  "/",
  "/series",
  "/live",
  "/events",
  "/announcements",
  "/testimonies",
  "/gallery",
];

export default async function sitemap() {
  // the fixed pages are still listed when the album list cannot be read
  const albums = await getAllAlbums().catch(() => []);
  return sitemapFor("media", [...PATHS, ...albums.map((a) => `/gallery/${a.slug}`)]);
}
