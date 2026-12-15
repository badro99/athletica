import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { site } from "@/data/config";
import { WhatsApp } from "@/components/Icons";

export const metadata = {
  title: "S/S 26 Collection — Coming Soon",
  description:
    "Our Spring / Summer 26 collection is on its way — lighter knits and new silhouettes. Be the first to know when it drops.",
  alternates: { canonical: "/collections/ss-26/" },
  // No products yet — keep it out of the index until the drop is live.
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title: "S/S 26 Collection — Coming Soon — ATHLETICA WEAR",
    description:
      "Our Spring / Summer 26 collection is on its way. Be the first to know when it drops.",
    url: "/collections/ss-26/",
  },
};

export default function SS26Page() {
  return (
    <div className="pt-12 sm:pt-16 pb-24 sm:pb-32">
      <Container>
        <div className="text-center max-w-xl mx-auto py-14 sm:py-24">
          <Reveal as="p" className="eyebrow">
            Spring / Summer 26
          </Reveal>
          <Reveal
            as="h1"
            delay={80}
            className="section-title mt-3 text-[clamp(2.4rem,6vw,4rem)]"
          >
            Coming soon
          </Reveal>
          <Reveal as="p" delay={150} className="text-ink-soft mt-5 leading-relaxed">
            Our S/S 26 collection is in the making — lighter knits, new
            silhouettes, the same second-skin feel. Be the first to know the
            moment it drops.
          </Reveal>
          <Reveal
            delay={230}
            className="mt-9 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              <WhatsApp width={18} height={18} /> Notify me on WhatsApp
            </Button>
            <Button href="/collections/fw-26" variant="outline" size="lg">
              Shop F/W 26
            </Button>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
