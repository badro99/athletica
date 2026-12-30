import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ShopBrowser from "@/components/shop/ShopBrowser";
import { getNewCollection } from "@/data/products";
import { site } from "@/data/config";

export const metadata = {
  title: "S/S 27 Collection",
  description:
    "Shop the Spring / Summer 27 collection — the new halter and wide-leg set. Cash on delivery across Morocco, free delivery over 1000 MAD.",
  alternates: { canonical: "/collections/ss-27/" },
  openGraph: {
    type: "website",
    title: "S/S 27 Collection — ATHLETICA WEAR",
    description:
      "Our new Spring / Summer 27 drop: the halter and wide-leg set. Cash on delivery across Morocco.",
    url: "/collections/ss-27/",
  },
};

export default function SS27Page() {
  const items = getNewCollection("S/S 27");

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ATHLETICA WEAR — S/S 27 collection",
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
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
      {
        "@type": "ListItem",
        position: 3,
        name: "S/S 27",
        item: `${site.url}/collections/ss-27/`,
      },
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
            New Collection · S/S 27
          </Reveal>
          <Reveal
            as="h1"
            delay={80}
            className="section-title mt-3 text-[clamp(2.4rem,6vw,4rem)]"
          >
            Spring / Summer 27
          </Reveal>
          <Reveal as="p" delay={150} className="text-ink-soft mt-4 leading-relaxed">
            Our new-season drop: a halter bra and wide-leg trousers in burgundy,
            blueberry and white. Made to move, made to be seen.
          </Reveal>
        </header>

        <ShopBrowser products={items} />
      </Container>
    </div>
  );
}
