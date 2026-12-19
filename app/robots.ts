import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  /* L'aperçu (refonte.) se construit avec NEXT_PUBLIC_SANS_UMAMI=1 : il ne
     doit jamais être indexé. La production garde les règles normales. */
  if (process.env.NEXT_PUBLIC_SANS_UMAMI === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
