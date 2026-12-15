import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ShopBrowser from "@/components/shop/ShopBrowser";
import { getOffSeasonCollection } from "@/data/products";
import { site } from "@/data/config";

export const metadata = {
  title: "S/S 26 Collection",
  description:
    "Shop the Spring / Summer 26 collection — our core second-skin sets and leggings, ready to wear from studio to street. Cash on delivery across Morocco, free delivery over 1000 MAD.",
  alternates: { canonical: "/collections/ss-26/" },
  openGraph: {
    type: "website",
    title: "S/S 26 Collection — ATHLETICA WEAR",
    description:
      "Our Spring / Summer 26 edit — core second-skin sets and leggings in the tones you reach for all year. Cash on delivery across Morocco.",
    url: "/collections/ss-26/",
  },
};

export default function SS26Page() {
  const items = getOffSeasonCollection("F/W 26");

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ATHLETICA WEAR — S/S 26 collection",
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
        name: "S/S 26",
        item: `${site.url}/collections/ss-26/`,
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
            Collection · S/S 26
          </Reveal>
          <Reveal
            as="h1"
            delay={80}
            className="section-title mt-3 text-[clamp(2.4rem,6vw,4rem)]"
          >
            Spring / Summer 26
          </Reveal>
          <Reveal as="p" delay={150} className="text-ink-soft mt-4 leading-relaxed">
            Our Spring / Summer edit — the Love, Sculpt and Elevate sets and
            leggings you reach for all year, cut from the buttery second-skin
            knit you already love. Cash on delivery across Morocco.
          </Reveal>
        </header>

        <ShopBrowser products={items} />
      </Container>
    </div>
  );
}
