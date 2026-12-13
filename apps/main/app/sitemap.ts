import { sitemapFor } from "@ros/shared/seo";

const PATHS = [
  "/",
  "/about",
  "/first-timer",
  "/second-timer",
  "/new-believer",
  "/member",
  "/e-member",
  "/membership",
  "/ministries",
  "/ministries/hearts-of-david",
  "/ministries/oaks-of-righteousness",
  "/ministries/wisdom-group",
  "/ministries/graceful-oaks",
  "/ministries/choir",
  "/ministries/kids-and-teens",
  "/cell-church",
  "/groups",
  "/join",
  "/give",
  "/buildingproject",
  "/celebrations",
  "/welfare",
  "/requests/prayer",
  "/requests/counseling",
  "/requests/suggestion",
  "/requests/baby-dedication",
  "/requests/baby-christening",
  "/marketplace",
  "/light-up-ikeja",
  "/ql",
];

export default function sitemap() {
  return sitemapFor("main", PATHS);
}
