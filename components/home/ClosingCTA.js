import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

export default function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-burgundy text-cream">
      {/* faint brand watermark */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-serif text-[28vw] leading-none text-cream/[0.05] whitespace-nowrap"
      >
        Athletica
      </span>
      <Container className="relative py-20 sm:py-28 text-center">
        <Reveal
          as="p"
          className="text-[0.7rem] uppercase tracking-[0.32em] text-pink-soft"
        >
          For the woman you&apos;re becoming
        </Reveal>
        <Reveal
          as="h2"
          delay={90}
          className="mt-4 font-serif text-[clamp(2.6rem,6.5vw,4.8rem)] leading-[1]"
        >
          Become her.
        </Reveal>
        <Reveal
          as="p"
          delay={170}
          className="mt-5 mx-auto max-w-md text-cream/80 leading-relaxed"
        >
          Premium activewear, cash on delivery across Morocco. Your next
          favourite set is waiting.
        </Reveal>
        <Reveal delay={260} className="mt-9 flex justify-center">
          <Button href="/shop" variant="light" size="lg">
            Shop all
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
