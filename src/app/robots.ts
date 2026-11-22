import type { MetadataRoute } from "next";
import { wedding } from "@/config/wedding";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${wedding.siteUrl}/sitemap.xml` };
}
