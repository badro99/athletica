import { products } from "@/data/products";
import { site } from "@/data/config";

// Required so this metadata route is emitted as a static file under `output: export`.
export const dynamic = "force-static";

// Generated to /sitemap.xml at build time. Trailing slashes match the static
// export (next.config: trailingSlash: true) so URLs resolve without redirects.
export default function sitemap() {
  const base = site.url;
  const now = new Date();

  const staticRoutes = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/collections/ss-27/`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/collections/fw-26/`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/collections/ss-26/`, changeFrequency: "weekly", priority: 0.85 },
  ];

  const productRoutes = products
    .filter((p) => !p.comingSoon)
    .map((p) => ({
      url: `${base}/shop/${p.slug}/`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...productRoutes].map((r) => ({
    ...r,
    lastModified: now,
  }));
}
