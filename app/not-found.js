import Link from "next/link";
import Container from "@/components/Container";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="py-28 sm:py-40">
      <Container size="narrow" className="text-center">
        <p className="eyebrow">404</p>
        <h1 className="font-serif text-4xl sm:text-6xl mt-3">
          This page wandered off.
        </h1>
        <p className="text-ink-soft mt-4 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist — but your next
          favourite set does.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-burgundy text-cream text-xs uppercase tracking-[0.14em] px-7 py-3.5 mt-8 hover:bg-burgundy-deep transition-colors"
        >
          Back to the shop <ArrowRight width={16} height={16} />
        </Link>
      </Container>
    </div>
  );
}
