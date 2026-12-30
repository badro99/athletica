"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { Bag, Menu, Close, ChevronDown } from "./Icons";
import { useCart } from "./cart/CartProvider";

// Shop dropdown — the label links to "Shop all", the panel reveals the seasons.
const COLLECTIONS = [
  { label: "Shop all", href: "/shop" },
  { label: "S/S 27", href: "/collections/ss-27" },
  { label: "F/W 26", href: "/collections/fw-26" },
  { label: "S/S 26", href: "/collections/ss-26" },
];

const SECONDARY = [
  { label: "Our Story", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

// Flattened for the mobile overlay.
const MOBILE_LINKS = [...COLLECTIONS, ...SECONDARY];

export default function Navbar() {
  const { count, hydrated, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  // On the homepage the header floats transparently over the hero image until
  // you scroll, so the logo + menu go white to read against the photo. Every
  // other page (and the homepage once scrolled) keeps the solid cream header.
  const onHero = pathname === "/" && !scrolled;

  const linkCls = `link-underline text-[0.72rem] uppercase tracking-[0.18em] transition-colors ${
    onHero ? "text-cream/90 hover:text-cream" : "text-ink/80 hover:text-burgundy"
  }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-cream/85 backdrop-blur-md shadow-[0_4px_30px_-12px_rgba(26,26,26,0.12)]"
            : onHero
              ? "bg-transparent"
              : "bg-cream/60 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-16 sm:h-[72px]">
            {/* Left — desktop links / mobile burger */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className={`lg:hidden -ml-2 p-2 transition-colors ${
                  onHero ? "text-cream hover:text-cream/70" : "text-ink hover:text-burgundy"
                }`}
              >
                <Menu />
              </button>
              <ul className="hidden lg:flex items-center gap-8">
                {/* Shop — label links to /shop, hover reveals the seasons */}
                <li className="relative group">
                  <Link href="/shop" className={`${linkCls} inline-flex items-center gap-1`}>
                    Shop
                    <ChevronDown
                      width={13}
                      height={13}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  </Link>
                  {/* pt-3 is the hover bridge so the panel survives the gap */}
                  <div className="absolute left-0 top-full pt-3 opacity-0 translate-y-1 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto">
                    <ul className="min-w-[190px] rounded-md bg-cream border border-ink/5 shadow-[0_18px_50px_-18px_rgba(26,26,26,0.35)] p-2">
                      {COLLECTIONS.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded px-3 py-2.5 text-[0.7rem] uppercase tracking-[0.16em] text-ink/75 hover:bg-cream-deep hover:text-burgundy transition-colors"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                {SECONDARY.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center — logo */}
            <div className={`flex justify-center ${onHero ? "text-cream" : "text-ink"}`}>
              <Logo />
            </div>

            {/* Right — cart */}
            <div className="flex items-center justify-end gap-1 sm:gap-3">
              <Link
                href="/shop"
                className={`hidden lg:inline-flex link-underline text-[0.72rem] uppercase tracking-[0.18em] transition-colors mr-2 ${
                  onHero ? "text-cream/90 hover:text-cream" : "text-ink/80 hover:text-burgundy"
                }`}
              >
                New In
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label="Open cart"
                className={`relative p-2 transition-colors ${
                  onHero ? "text-cream hover:text-cream/70" : "text-ink hover:text-burgundy"
                }`}
              >
                <Bag />
                {hydrated && count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-burgundy text-cream text-[0.6rem] font-semibold leading-none">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay — rendered OUTSIDE <header> because the header's
          backdrop-blur creates a containing block that would trap this fixed
          overlay to the header's height. */}
      <div
        className={`lg:hidden fixed inset-0 z-50 bg-cream transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-ink/10">
          <Logo />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="-mr-2 p-2 text-ink hover:text-burgundy"
          >
            <Close />
          </button>
        </div>
        <ul className="px-6 py-10 flex flex-col gap-2">
          {MOBILE_LINKS.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: `${menuOpen ? i * 60 + 80 : 0}ms` }}
              className={`transition-all duration-500 ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <Link
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block font-serif text-3xl py-3 text-ink hover:text-burgundy transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
