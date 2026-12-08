import type { MetadataRoute } from "next";
import { STATUS_PATH } from "@/lib/routes";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", STATUS_PATH] }, sitemap: `${site.url}/sitemap.xml` };
}
