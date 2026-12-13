import { sitemapFor } from "@ros/shared/seo";

const PATHS = [
  "/",
  "/believers-class",
  "/believers-class/register",
  "/water-baptism",
  "/water-baptism/register",
  "/workers-in-training",
  "/workers-in-training/register",
  "/school-of-disciples",
  "/school-of-disciples/register",
  "/school-of-ministry",
  "/school-of-ministry/register",
  "/rila",
  "/rila/apply",
  "/csr",
];

export default function sitemap() {
  return sitemapFor("training", PATHS);
}
