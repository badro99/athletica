import Image from "next/image";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { Check } from "@/components/Icons";

const points = [
  "Sculpting second-skin knit",
  "Signature heart back seam",
  "High-rise & squat-proof",
  "Matched bra + leggings",
];

export default function SignatureSpotlight() {
  return (
    <section className="bg-nude-tint">
      <Container className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 sm:py-24">
        <Reveal variant="left" className="order-2 lg:order-1">
          <p className="eyebrow">The Signature</p>
          <h2 className="section-title">
            A heart sewn
            <br />
            into every set
          </h2>
          <p className="section-sub">
            The Love Set is cut from a buttery, sculpting knit and finished with
            our signature heart back seam — a quiet detail that makes a strong
            silhouette feel unmistakably yours.
          </p>
          <ul className="mt-7 grid sm:grid-cols-2 gap-3">
            {points.map((pt) => (
              <li
                key={pt}
                className="flex items-center gap-2.5 text-sm text-ink-soft"
              >
                <span className="text-burgundy shrink-0">
                  <Check width={17} height={17} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/shop/love-set-red-wine" variant="primary" size="lg">
              Shop the Love Set
            </Button>
          </div>
        </Reveal>

        <Reveal variant="right" delay={120} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] rounded-md overflow-hidden bg-cream shadow-sm">
            <Image
              src="/products/love-set-red-wine-2.jpg"
              alt="Close detail of the Love Set heart back seam in Red Wine"
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
              style={{ objectPosition: "50% 38%" }}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
