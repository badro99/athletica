import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import { getFeaturedProducts } from "@/data/products";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts(4);
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <Reveal as="p" className="eyebrow">
              The Collection
            </Reveal>
            <Reveal as="h2" delay={80} className="section-title">
              Made to be lived in
            </Reveal>
          </div>
          <Reveal delay={140} className="hidden sm:block shrink-0">
            <Button href="/shop" variant="outline" size="md">
              Shop all
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-7">
          {featured.map((p, i) => (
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
