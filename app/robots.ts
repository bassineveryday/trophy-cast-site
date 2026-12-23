import type { MetadataRoute } from "next";

const SITE_URL = "https://trophycast.app";

/**
 * Keep internal tooling out of search results.
 *
 * /admin is guarded only on the client, so it does not belong in an index. This
 * is the crawler-facing half; it also ships a `noindex` layout so a crawler that
 * reaches the URL directly still refuses to list it.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/survey/", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
