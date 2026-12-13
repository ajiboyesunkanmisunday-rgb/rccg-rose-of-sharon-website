import { DEPARTMENTS } from "@ros/shared/kit/youth";
import { sitemapFor } from "@ros/shared/seo";

const PATHS = [
  "/",
  "/about",
  "/leadership",
  "/departments",
  "/youth-sunday",
  "/events",
  "/gallery",
  "/join",
  "/connect",
];

export default function sitemap() {
  return sitemapFor("youth", [...PATHS, ...DEPARTMENTS.map((d) => `/departments/${d.slug}`)]);
}
