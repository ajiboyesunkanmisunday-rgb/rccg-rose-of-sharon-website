import type { NextConfig } from "next";
import path from "node:path";

// Browsers block http:// calls from an https:// page, so the site calls /ros-api/* on its own origin
// and the server forwards it to the ROS API. Point ROS_API_ORIGIN at the new server when moving.
const ROS_API_ORIGIN = process.env.ROS_API_ORIGIN || "http://137.184.72.16:6001";

const TRAINING_URL = (process.env.NEXT_PUBLIC_URL_TRAINING || (process.env.NODE_ENV === "production" ? "https://training.rccgros.org" : "http://localhost:3004")).replace(/\/+$/, "");

const MEDIA_URL = (process.env.NEXT_PUBLIC_URL_MEDIA || (process.env.NODE_ENV === "production" ? "https://media.rccgros.org" : "http://localhost:3005")).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(process.env.NEXT_STANDALONE === "1"
    ? { output: "standalone" as const, outputFileTracingRoot: path.join(__dirname, "../..") }
    : {}),
  env: { NEXT_PUBLIC_SITE: "main" },
  // the shared package lives two folders up, so let the bundler read from the repository root
  turbopack: { root: path.join(__dirname, "../..") },
  // Old addresses of forms that used to be embedded from another site now open the native forms.
  async redirects() {
    return [
      // the old Believers Class pages now live on the training site
      { source: "/membership-class", destination: `${TRAINING_URL}/believers-class`, permanent: true },
      { source: "/membership-class/:path*", destination: `${TRAINING_URL}/believers-class`, permanent: true },
      { source: "/ft", destination: "/first-timer", permanent: true },
      { source: "/ministries/women", destination: "/ministries/oaks-of-righteousness", permanent: true },
      { source: "/special-day", destination: "/celebrations#request", permanent: true },
      // pages the original design linked to that do not exist yet
      { source: "/cell-church/register", destination: "/membership", permanent: false },
      { source: "/cell-church/find", destination: "/membership", permanent: false },
      { source: "/map/register", destination: "/membership", permanent: false },
      { source: "/map/join", destination: "/membership", permanent: false },
      { source: "/ftabj", destination: "/first-timer", permanent: true },
      { source: "/prayer-request", destination: "/requests/prayer", permanent: true },
      { source: "/online-community", destination: "/e-member", permanent: true },
      { source: "/counselling", destination: "/requests/counseling", permanent: true },
      { source: "/pre-marital-counselling", destination: "/requests/counseling", permanent: true },
      { source: "/post-marital-counselling", destination: "/requests/counseling", permanent: true },
      { source: "/testimony", destination: "/testimonies", permanent: true },
      { source: "/testimonies", destination: `${MEDIA_URL}/testimonies`, permanent: false },
      { source: "/events", destination: `${MEDIA_URL}/events`, permanent: false },
      { source: "/announcements", destination: `${MEDIA_URL}/announcements`, permanent: false },
      { source: "/gallery", destination: `${MEDIA_URL}/gallery`, permanent: false },
      { source: "/st", destination: "/ql", permanent: true },
      { source: "/newcampusvolunteers", destination: "/ql", permanent: true },
      { source: "/discipleship", destination: "/ql", permanent: true },
      { source: "/ccilegacyfellowsprogram", destination: "/ql", permanent: true },
      { source: "/ccilegacyprojectspotlight", destination: "/ql", permanent: true },
      { source: "/feedback-survey", destination: "/ql", permanent: true },
      { source: "/gpa", destination: "/ql", permanent: true },
      { source: "/helpline-volunteers", destination: "/ql", permanent: true },
      { source: "/pfl", destination: "/ql", permanent: true },
      { source: "/rbcuk", destination: "/ql", permanent: true },
      { source: "/seniors-connect", destination: "/ql", permanent: true },
      { source: "/yaf-feedback", destination: "/ql", permanent: true },
    ];
  },
  // Pictures, fonts and logos rarely change: let browsers keep them for a day and refresh quietly in the background
  // (Vercel's default for public files is "re-check every time", which is what made repeat visits slow).
  async headers() {
    return [
      // kept out of search results: pages that show people, exams and staff views
      { source: "/face-of-the-month/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/profile-photos", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/map", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      {
        // standard safety headers; nothing about how the pages look or work changes
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/:file(.*\\.(?:png|jpg|jpeg|webp|svg|gif|ico|woff2|mp4))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:dir(assets|home|gallery|buildingproject|csr|children|css)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async rewrites() {
    return [{ source: "/ros-api/:path*", destination: `${ROS_API_ORIGIN}/api/v1/:path*` }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
