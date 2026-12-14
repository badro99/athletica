import Image from "next/image";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { site } from "@/data/config";
import { Instagram, ArrowUpRight } from "@/components/Icons";

const shots = [
  { src: "/lifestyle/studio-deadlift.jpg", alt: "Mid-lift in a sunlit studio — the Align Set in Mocha" },
  { src: "/lifestyle/wild-2.jpg", alt: "Alea Set in Pink, out and about" },
  { src: "/lifestyle/city-matcha.jpg", alt: "Off-duty in the city with an iced matcha" },
  { src: "/lifestyle/pilates-pink.jpg", alt: "Love Set in Blush Pink at the studio" },
  { src: "/lifestyle/outdoor-blue.jpg", alt: "Elevate Set in Steel Blue, outdoors" },
  { src: "/lifestyle/seaside-2.jpg", alt: "Elevate Set at the coast" },
  { src: "/lifestyle/pilates-black.jpg", alt: "Love Set in Black on the reformer" },
  { src: "/lifestyle/outdoor-wine.jpg", alt: "Elevate Set in wine, outdoors" },
];

export default function LifestyleGallery() {
  return (
    <section className="py-20 sm:py-28 bg-cream-deep/40">
      <Container size="wide">
        <div className="flex items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <Reveal as="p" className="eyebrow">
              {site.instagramHandle}
            </Reveal>
            <Reveal as="h2" delay={80} className="section-title">
              Worn in the wild
            </Reveal>
          </div>
          <Reveal delay={140} className="shrink-0">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink hover:text-burgundy transition-colors link-underline"
            >
              <Instagram width={18} height={18} />
              <span className="hidden sm:inline">Follow us</span>
              <ArrowUpRight width={15} height={15} />
            </a>
          </Reveal>
        </div>

        {/* Mobile: edge-to-edge swipe filmstrip · Desktop: 6-up grid */}
        <Reveal
          variant="zoom"
          className="snap-row no-scrollbar flex sm:grid gap-2.5 sm:gap-3 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid-cols-4 lg:grid-cols-4"
        >
          {shots.map((shot) => (
            <a
              key={shot.src}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on Instagram"
              className="group relative w-[42%] sm:w-auto shrink-0 aspect-[3/4] overflow-hidden rounded-[4px] bg-nude-tint"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width:640px) 42vw, (max-width:1024px) 25vw, 23vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/15 transition-colors duration-500 grid place-items-center">
                <Instagram className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </span>
            </a>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
