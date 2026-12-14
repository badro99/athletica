import Image from "next/image";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 scroll-mt-24">
      <Container className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal variant="left" className="relative">
          <div className="relative aspect-[4/5] rounded-md overflow-hidden">
            <Image
              src="/lifestyle/summit-gold.jpg"
              alt="A woman standing at a mountain summit at golden hour in the Athletica Wear Solea Set in butter yellow"
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
              style={{ objectPosition: "50% 16%" }}
            />
          </div>
          <div className="absolute -bottom-5 right-2 sm:right-6 bg-cream shadow-xl rounded-md px-6 py-4 max-w-[220px]">
            <p className="font-serif italic text-xl leading-tight text-burgundy">
              Become her.
            </p>
            <p className="text-[0.72rem] text-ink-soft mt-1 uppercase tracking-[0.14em]">
              Strong · Soft · Certain
            </p>
          </div>
        </Reveal>

        <Reveal variant="right" delay={120}>
          <p className="eyebrow">Our Story</p>
          <h2 className="section-title">
            For The Woman
            <br />
            You&apos;re Becoming
          </h2>
          <div className="mt-6 space-y-5 text-ink-soft leading-relaxed max-w-xl">
            <p>
              Athletica Wear was created for women who are constantly evolving.{" "}
              <span className="text-ink">
                The women who show up when it&apos;s hard. The women who chase
                their goals. The women who choose growth every single day.
              </span>
            </p>
            <p>
              Our mission is to create activewear that combines confidence,
              comfort and performance, helping women feel powerful both inside
              and outside the gym.
            </p>
            <p className="font-serif italic text-ink text-lg sm:text-xl leading-snug">
              Because Athletica isn&apos;t just about what you wear. It&apos;s
              about becoming the woman you&apos;ve always dreamed of being.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/shop" variant="outline" size="lg">
              Explore the collection
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
