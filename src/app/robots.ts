import type { MetadataRoute } from "next";
import { PRODUCTION_ORIGIN } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/launch", "/package", "/wardrobe/study", "/admin", "/ms-tm01", "/api", "/bag", "/closet", "/shop/confirmed"],
    },
    host: PRODUCTION_ORIGIN,
    sitemap: `${(process.env.SITE_URL || PRODUCTION_ORIGIN).replace(/\/$/, "")}/sitemap.xml`,
  };
}
