import Link from "next/link";

/**
 * Text wordmark — recolorable (inherits currentColor), crisp at any size.
 * Mirrors the brand mark: "Athletica." with a small tracked "WEAR".
 */
export default function Logo({ className = "", onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="ATHLETICA WEAR — home"
      className={`group inline-flex flex-col items-center leading-none text-current ${className}`}
    >
      <span className="font-sans font-extrabold tracking-[-0.02em] text-[1.5rem] sm:text-[1.65rem] leading-[0.85]">
        Athletica<span className="text-burgundy">.</span>
      </span>
      <span className="font-sans text-[0.5rem] sm:text-[0.55rem] font-semibold uppercase tracking-[0.62em] pl-[0.62em] mt-[3px] opacity-80">
        Wear
      </span>
    </Link>
  );
}
