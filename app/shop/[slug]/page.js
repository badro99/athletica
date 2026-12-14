import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/shop/ProductGallery";
import AddToCart from "@/components/shop/AddToCart";
import LivePrice from "@/components/pricing/LivePrice";
import {
  getProductBySlug,
  getColorways,
  products,
} from "@/data/products";
import { site } from "@/data/config";
import { Star, Truck, Cash, Check } from "@/components/Icons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const title = `${product.name} — ${product.color}`;
  const url = `/shop/${product.slug}/`;
  const image = product.images?.[0];

  return {
    title,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${title} — ${site.name}`,
      description: product.description,
      url,
      ...(image
        ? { images: [{ url: image, alt: `${product.name} in ${product.color}` }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${site.name}`,
      description: product.tagline || product.description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

const trust = [
  { icon: Cash, text: "Cash on delivery across Morocco" },
  { icon: Truck, text: "Free delivery on orders over 1000 MAD" },
];

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const colorways = getColorways(product);

  const related = [...products]
    .filter((p) => p.slug !== product.slug && !p.comingSoon)
    .sort(
      (a, b) =>
        (a.family === product.family ? 1 : 0) -
        (b.family === product.family ? 1 : 0)
    )
    .slice(0, 4);

  // --- Structured data: Product + Breadcrumb ---
  const canonical = `${site.url}/shop/${product.slug}/`;
  const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonical}#product`,
    name: `${product.name} — ${product.color}`,
    description: product.description,
    image: (product.images || []).map((i) => `${site.url}${i}`),
    sku: product.slug,
    category: product.category,
    color: product.color,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: canonical,
      priceCurrency: site.currency,
      price: product.price,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.name },
    },
    ...(product.rating && product.reviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviews,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${site.url}/shop/` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${product.name} — ${product.color}`,
        item: canonical,
      },
    ],
  };

  return (
    <div className="pt-6 pb-20 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Container>
        {/* Breadcrumb */}
        <nav className="text-[0.72rem] text-ink-faint mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span>/</span>
          <span className="text-ink-soft">
            {product.name} — {product.color}
          </span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:sticky lg:top-24">
            <ProductGallery
              images={product.images}
              name={product.name}
              color={product.color}
            />
          </div>

          {/* Info */}
          <div className="lg:py-2">
            <Reveal>
              {product.badge && (
                <span className="inline-block text-[0.62rem] uppercase tracking-[0.18em] bg-nude px-2.5 py-1 rounded-full mb-3">
                  {product.badge}
                </span>
              )}
              <h1 className="font-serif text-4xl sm:text-5xl leading-tight">
                {product.name}
              </h1>
              <p className="text-ink-soft mt-1.5">{product.color}</p>

              {product.rating && (
                <div className="flex items-center gap-1.5 mt-3 text-sm text-ink-soft">
                  <span className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < Math.round(product.rating)
                            ? "text-burgundy"
                            : "text-ink/15"
                        }
                        width={15}
                        height={15}
                      />
                    ))}
                  </span>
                  <span>
                    {product.rating.toFixed(1)} · {product.reviews} reviews
                  </span>
                </div>
              )}

              {/* Price — live from the dashboard */}
              <div className="mt-5">
                <LivePrice
                  slug={product.slug}
                  price={product.price}
                  compareAt={product.compareAt}
                />
              </div>

              <p className="mt-5 text-ink-soft leading-relaxed max-w-prose">
                {product.description}
              </p>

              {/* Colorways */}
              {colorways.length > 1 && (
                <div className="mt-6">
                  <p className="text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft mb-2.5">
                    Colour —{" "}
                    <span className="text-ink normal-case tracking-normal">
                      {product.color}
                    </span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {colorways.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/shop/${c.slug}`}
                        aria-label={c.color}
                        title={c.color}
                        className={`w-9 h-9 rounded-full ring-1 ring-inset ring-ink/15 transition-transform hover:scale-110 ${
                          c.slug === product.slug
                            ? "outline outline-2 outline-offset-2 outline-burgundy"
                            : ""
                        }`}
                        style={{ backgroundColor: c.swatch }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Buy box */}
              <div className="mt-8">
                <AddToCart product={product} />
              </div>

              {/* Trust */}
              <ul className="mt-8 pt-6 border-t border-ink/10 space-y-3">
                {trust.map((t) => (
                  <li
                    key={t.text}
                    className="flex items-center gap-3 text-sm text-ink-soft"
                  >
                    <span className="text-burgundy shrink-0">
                      <t.icon width={20} height={20} />
                    </span>
                    {t.text}
                  </li>
                ))}
              </ul>

              {/* Details */}
              {product.details?.length > 0 && (
                <div className="mt-8 pt-6 border-t border-ink/10">
                  <h2 className="text-[0.82rem] uppercase tracking-[0.16em] text-ink mb-3">
                    The details
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {product.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-sm text-ink-soft"
                      >
                        <span className="text-burgundy shrink-0">
                          <Check width={16} height={16} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24 sm:mt-32">
            <div className="flex items-end justify-between mb-10">
              <h2 className="section-title text-[clamp(1.8rem,4vw,2.8rem)]">
                You may also love
              </h2>
              <Link
                href="/shop"
                className="hidden sm:inline-block text-[0.72rem] uppercase tracking-[0.14em] text-ink-soft hover:text-burgundy link-underline"
              >
                Shop all
              </Link>
            </div>
            {/* Mobile: swipe row · Desktop: 4-up grid */}
            <div className="snap-row no-scrollbar flex sm:grid gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-7 sm:gap-y-10">
              {related.map((p) => (
                <div key={p.slug} className="w-[56%] sm:w-auto shrink-0">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
