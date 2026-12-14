import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { valueProps } from "@/data/config";
import { Cash, Truck, Sparkle } from "@/components/Icons";

const ICONS = { cod: Cash, truck: Truck, sparkle: Sparkle };

export default function ValueProps() {
  return (
    <section className="bg-cream-deep/60 border-b border-ink/5">
      <Container className="py-9 sm:py-11">
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-6 sm:gap-y-8">
          {valueProps.map((v, i) => {
            const Icon = ICONS[v.icon] || Sparkle;
            return (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 90}
                className="flex items-start gap-3"
              >
                <span className="text-burgundy shrink-0 mt-0.5">
                  <Icon />
                </span>
                <div>
                  <p className="text-[0.84rem] font-semibold tracking-wide">
                    {v.title}
                  </p>
                  <p className="text-ink-soft text-[0.78rem] mt-1 leading-snug">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
