import Image from "next/image";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-svh flex items-end lg:items-center overflow-hidden bg-ink scroll-mt-24"
    >
      {/* Background image — art-directed like the hero: a tall crop on mobile, a
          wide desktop crop. The subject sits on the right so the overlaid copy
          reads cleanly over open sky on the left. */}
      <div className="absolute inset-0">
        {/* Mobile: tall portrait crop */}
        <Image
          src="/lifestyle/summit-gold.jpg"
          alt="A woman at a mountain summit at golden hour in the Athletica Wear Solea Set in butter yellow"
          fill
          sizes="100vw"
          className="object-cover object-[50%_20%] lg:hidden"
        />
        {/* Desktop: wide crop (decorative duplicate of the above) */}
        <Image
          src="/lifestyle/summit-gold-wide.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="hidden lg:block object-cover object-[70%_center]"
        />
        {/* Bottom scrim — keeps the mobile copy legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/5" />
        {/* Left scrim — deepened on desktop so the left-aligned copy stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent lg:from-ink/85 lg:via-ink/40 lg:to-transparent" />
      </div>

      <Container className="relative pb-16 sm:pb-24 pt-32 lg:py-0">
        <div className="max-w-xl lg:max-w-[42rem] text-cream">
          <Reveal
            as="p"
            className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream/70"
          >
            Our Story
          </Reveal>
          <Reveal
            as="h2"
            delay={120}
            className="mt-3 font-serif font-medium text-[clamp(2.4rem,6.4vw,4.25rem)] leading-[0.98]"
          >
            For The Woman
            <br />
            You&apos;re Becoming
          </Reveal>
          <div className="mt-6 space-y-4 text-cream/85 leading-relaxed max-w-md">
            <p>
              Athletica Wear was created for women who are constantly evolving —
              the women who show up when it&apos;s hard, who chase their goals,
              who choose growth every single day.
            </p>
            <p className="hidden sm:block text-cream/70">
              Activewear that combines confidence, comfort and performance,
              helping you feel powerful both inside and outside the gym.
            </p>
            <p className="font-serif italic text-cream text-lg sm:text-xl leading-snug">
              Because Athletica isn&apos;t just about what you wear. It&apos;s
              about becoming the woman you&apos;ve always dreamed of being.
            </p>
          </div>
          <Reveal delay={240} className="mt-8">
            <Button href="/shop" variant="light" size="lg">
              Explore the collection
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
