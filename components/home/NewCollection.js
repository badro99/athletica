import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { getNewCollection } from "@/data/products";

// Homepage feature for the current drop (F/W 26). A tight 4-up row so the new
// collection reads as a focused edit; the full drop lives on /collections/fw-26.
export default function NewCollection() {
  const items = getNewCollection().slice(0, 4);
  if (!items.length) return null;

  return (
    <section
      id="new-collection"
      className="pt-10 sm:pt-14 pb-20 sm:pb-28 bg-cream-deep/50 scroll-mt-24"
    >
      <Container>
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
            <Button href="/collections/fw-26" variant="outline" size="md">
              Shop new in
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-7">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 90}>
              <ProductCard product={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 sm:hidden flex justify-center">
          <Button href="/collections/fw-26" variant="outline">
            Shop new in
          </Button>
        </div>
      </Container>
    </section>
  );
}
