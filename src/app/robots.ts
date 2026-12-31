import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Crawling stays allowed so crawlers can read the `noindex` tag while content is sample data. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).href,
  };
}
