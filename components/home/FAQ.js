import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { ChevronDown, WhatsApp } from "@/components/Icons";
import { site } from "@/data/config";
import { formatPrice } from "@/lib/format";

// One source of truth for the visible accordion AND the FAQPage structured data,
// so what shoppers read and what Google / AI answer engines index always match.
// Answers pull live figures from config, so they can't drift out of date.
const FAQS = [
  {
    q: "Do you offer cash on delivery (COD)?",
    a: "Yes — every order across Morocco is cash on delivery. You pay in cash when your parcel arrives at your door, so there's no card or online payment needed.",
  },
  {
    q: "How much does delivery cost?",
    a: `Delivery is a flat ${formatPrice(
      site.deliveryFee
    )} anywhere in Morocco, and it's completely free on every order of ${formatPrice(
      site.freeShippingThreshold
    )} or more.`,
  },
  {
    q: "How long will my order take to arrive?",
    a: "Most orders arrive within 2 to 4 working days after we confirm them, wherever you are in Morocco. We confirm every order by phone or WhatsApp before dispatch, so you always know it's on the way.",
  },
  {
    q: "What sizes do you offer, and how do I choose?",
    a: "Our sets run XS to XL in a four-way-stretch, second-skin knit that moves with you. If you're between sizes, size down for a compressive fit or up for a more relaxed one.",
  },
  {
    q: "Is the fabric really squat-proof?",
    a: "Yes. Our signature knit is fully opaque and squat-proof — buttery-soft, sculpting and made to stay put through every rep, wash after wash.",
  },
  {
    q: "Where in Morocco do you deliver?",
    a: "Everywhere. From Casablanca, Rabat and Marrakech to Tanger, Agadir, Fès and beyond — if you're in Morocco, we deliver to you, cash on delivery.",
  },
];

export default function FAQ() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="py-20 sm:py-28 scroll-mt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal as="p" className="eyebrow">
            Good to know
          </Reveal>
          <Reveal as="h2" delay={80} className="section-title">
            Questions,
            <br />
            answered
          </Reveal>
          <Reveal as="p" delay={140} className="section-sub">
            Everything you need before you order — delivery, sizing and the
            fabric. Still unsure about something?
          </Reveal>
          <Reveal delay={200} className="mt-5">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-burgundy hover:text-burgundy-deep link-underline"
            >
              <WhatsApp width={18} height={18} /> Message us on WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal
            as="ul"
            className="border-t border-b border-ink/10 divide-y divide-ink/10"
          >
            {FAQS.map((f) => (
              <li key={f.q}>
                <details className="group">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden py-5 text-ink font-medium text-[0.98rem] sm:text-lg hover:text-burgundy transition-colors">
                    {f.q}
                    <span className="text-burgundy shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180">
                      <ChevronDown width={18} height={18} />
                    </span>
                  </summary>
                  <p className="pb-5 -mt-1 text-ink-soft leading-relaxed max-w-2xl">
                    {f.a}
                  </p>
                </details>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
