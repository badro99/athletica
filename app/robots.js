import { site } from "@/data/config";

// Required so this metadata route is emitted as a static file under `output: export`.
export const dynamic = "force-static";

// Generated to /robots.txt at build time. Lets everything be crawled (incl. AI
// answer-engine crawlers) except the checkout, and points to the sitemap.
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/checkout/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
