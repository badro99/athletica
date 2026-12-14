import Image from "next/image";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { ArrowRight, Star } from "@/components/Icons";
import { getCatalogStats } from "@/data/products";

export default function Hero() {
  const { ratingValue, reviewCountRounded } = getCatalogStats();

  return (
    <section className="relative min-h-[92svh] lg:min-h-[86vh] flex items-end lg:items-center overflow-hidden bg-ink">
      {/* Background image — swap /public/lifestyle/hero.jpg to change */}
      <div className="absolute inset-0">
        <Image
          src="/lifestyle/hero.jpg"
          alt="Two women in the Athletica Wear F/W 26 collection — the Alea and Solea sets"
          fill
          priority
          sizes="100vw"
          // Mobile keeps the original 50% 20% crop. On desktop the wide, shorter
          // frame crops a portrait image vertically, so anchor higher to keep the
          // models' faces in view.
          className="object-cover object-[50%_20%] lg:object-[50%_6%] hero-zoom"
        />
        {/* Bottom scrim — keeps the mobile headline legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" />
        {/* Left scrim — deepened on desktop so the centred copy stays crisp
            without washing out the imagery on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent lg:from-ink/85 lg:via-ink/40 lg:to-transparent" />
      </div>

      <Container className="relative pb-16 sm:pb-24 pt-32 lg:py-0">
        <div className="max-w-2xl lg:max-w-[40rem] text-cream">
          <Reveal
            as="p"
            delay={100}
            className="flex items-center gap-3 text-sm sm:text-base font-bold uppercase tracking-[0.34em] text-cream/90"
          >
            <span aria-hidden className="hidden lg:block h-px w-10 bg-cream/45" />
            Athletica Wear
          </Reveal>
          <Reveal
            as="h1"
            delay={240}
            className="mt-5 font-serif font-medium text-[clamp(2.9rem,8.4vw,5.25rem)] leading-[0.94]"
          >
            Confidence
            <br />
            starts here.
          </Reveal>
          <Reveal
            as="p"
            delay={400}
            className="mt-6 max-w-md text-cream/85 text-base sm:text-lg leading-relaxed"
          >
            Premium activewear for the woman you&apos;re becoming. Second-skin,
            squat-proof and made to move — with cash on delivery across Morocco.
          </Reveal>
          <Reveal
            delay={560}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-sm sm:max-w-none"
          >
            <Button
              href="/shop"
              variant="light"
              size="lg"
              className="w-full sm:w-auto"
            >
              Shop Now <ArrowRight width={16} height={16} />
            </Button>
            <Button
              href="/shop/love-set-red-wine"
              variant="outlineLight"
              size="lg"
              className="w-full sm:w-auto"
            >
              The Love Set
            </Button>
          </Reveal>

          {/* Social proof — desktop only, so the mobile hero is untouched.
              Figures come from getCatalogStats() (real per-product reviews). */}
          <Reveal
            delay={700}
            className="hidden lg:flex items-center gap-3 mt-9"
          >
            <span className="flex text-cream" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} width={16} height={16} />
              ))}
            </span>
            <span className="text-cream/85 text-sm tracking-wide">
              Rated {ratingValue.toFixed(1)}/5 by {reviewCountRounded}+ women
              across Morocco
            </span>
          </Reveal>
        </div>
      </Container>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-cream/55">
        <span className="text-[0.58rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="w-px h-8 bg-cream/40 animate-pulse" />
      </div>
    </section>
  );
}
