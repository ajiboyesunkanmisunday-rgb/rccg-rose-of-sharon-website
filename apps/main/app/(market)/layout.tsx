import type { Metadata } from "next";
import { seoDefaults } from "@ros/shared/seo";
import ChurchData from "@ros/shared/kit/ChurchData";
import "./market.css";
import FormChecks from "@ros/shared/kit/FormChecks";

export const metadata: Metadata = {
  ...seoDefaults("main"),
  title: "ROS Marketplace | RCCG Rose of Sharon",
  description: "Shop within the family — quality goods from the RCCG Rose of Sharon church community.",
  icons: { icon: [{ url: "/ros-logo.png", type: "image/png" }] },
};

export default function MarketLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ChurchData />
        <FormChecks />
        {children}
      </body>
    </html>
  );
}
