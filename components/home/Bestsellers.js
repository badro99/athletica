import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import { getBestsellers } from "@/data/products";

// The pieces our customers reach for most — ranked by sales (review volume as
// the proxy, Bestseller badge pinned first). See getBestsellers in data/products.
export default function Bestsellers() {
  const items = getBestsellers(4);
  if (!items.length) return null;

  return (
    <section className="pt-16 sm:pt-20 pb-20 sm:pb-28">
      <Container>
        <div className="flex items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <Reveal as="p" className="eyebrow">
              Loved most
            </Reveal>
            <Reveal as="h2" delay={80} className="section-title">
              Bestsellers
            </Reveal>
          </div>
          <Reveal delay={140} className="hidden sm:block shrink-0">
            <Button href="/shop" variant="outline" size="md">
              Shop all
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
          <Button href="/shop" variant="outline">
            Shop all
          </Button>
        </div>
      </Container>
    </section>
  );
}
