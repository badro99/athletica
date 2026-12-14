import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ShopBrowser from "@/components/shop/ShopBrowser";
import { products } from "@/data/products";
import { site } from "@/data/config";

export const metadata = {
  title: "Shop the Collection",
  description:
    "Shop premium women's activewear — matching sets, leggings and more. Cash on delivery across Morocco, free delivery over 1000 MAD.",
  alternates: { canonical: "/shop/" },
  openGraph: {
    type: "website",
    title: "Shop the Collection — ATHLETICA WEAR",
    description:
      "Shop premium women's activewear — matching sets, leggings and more. Cash on delivery across Morocco.",
    url: "/shop/",
  },
};

export default function ShopPage() {
  const live = products.filter((p) => !p.comingSoon);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ATHLETICA WEAR — the collection",
    numberOfItems: live.length,
    itemListElement: live.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/shop/${p.slug}/`,
      name: `${p.name} — ${p.color}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${site.url}/shop/` },
    ],
  };

  return (
    <div className="pt-12 sm:pt-16 pb-20 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Container>
        <header className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <Reveal as="p" className="eyebrow">
            Cash on delivery across Morocco
          </Reveal>
          <Reveal
            as="h1"
            delay={80}
            className="section-title mt-3 text-[clamp(2.4rem,6vw,4rem)]"
          >
            Our Collection
          </Reveal>
          <Reveal as="p" delay={150} className="text-ink-soft mt-4 leading-relaxed">
            Second-skin sets and studio staples, designed to make you feel strong
            and certain — wherever the day takes you.
          </Reveal>
        </header>

        <ShopBrowser products={products} />
      </Container>
    </div>
  );
}
