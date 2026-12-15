import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { getNewCollection } from "@/data/products";
import LivePrice from "@/components/pricing/LivePrice";
import { ArrowRight } from "@/components/Icons";

// Homepage feature for the current drop (F/W 26). Editorial 2-up so the new
// collection reads as an event, not another row in the product grid.
export default function NewCollection() {
  // Curated 4-up teaser (2×2) — the full drop lives in /shop via the "Shop new
  // in" button. Keeps the homepage feature tight and avoids an orphan odd card.
  const items = getNewCollection().slice(0, 4);
  if (!items.length) return null;

  return (
    <section id="new-collection" className="pt-10 sm:pt-14 pb-20 sm:pb-28 bg-cream-deep/50 scroll-mt-24">
      <Container size="wide">
        <div className="flex items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <Reveal as="p" className="eyebrow">
              New Collection · F/W 26
            </Reveal>
            <Reveal as="h2" delay={80} className="section-title">
              Just dropped
            </Reveal>
          </div>
          <Reveal delay={140} className="hidden sm:block shrink-0">
            <Button href="/shop" variant="outline" size="md">
              Shop new in
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120} variant="zoom">
              <Link
                href={`/shop/${p.slug}`}
                aria-label={`${p.name} — ${p.color}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-md bg-nude-tint"
              >
                <Image
                  src={p.images[0]}
                  alt={`${p.name} in ${p.color}`}
                  fill
                  priority={i < 2}
                  sizes="(max-width:640px) 92vw, 46vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />

                <span className="absolute top-4 left-4 z-10 text-[0.6rem] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full font-medium bg-cream/95 text-ink">
                  New
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent">
                  <div className="flex items-end justify-between gap-4 text-cream">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
                        {p.name}
                      </h3>
                      <p className="text-cream/80 text-sm mt-0.5">{p.color}</p>
                      <p className="mt-2 font-medium">
                        <LivePrice slug={p.slug} price={p.price} variant="plain" />
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] pb-1 opacity-0 translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0">
                      Shop now <ArrowRight width={15} height={15} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:hidden flex justify-center">
          <Button href="/shop" variant="outline">
            Shop new in
          </Button>
        </div>
      </Container>
    </section>
  );
}
