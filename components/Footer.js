import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { site } from "@/data/config";
import { Instagram, WhatsApp } from "./Icons";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "The Love Set", href: "/shop/love-set-red-wine" },
  { label: "The Elevate Set", href: "/shop/elevate-set-blue" },
  { label: "New In", href: "/shop" },
];

const helpLinks = [
  { label: "Cash on Delivery", href: "/#about" },
  { label: "Size Guide", href: "/shop" },
  { label: "Contact Us", href: "/#contact" },
];

export default function Footer() {
  const year = 2026;
  return (
    <footer id="contact" className="bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid gap-12 lg:gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-5">
            <div className="text-cream">
              <Logo className="items-start" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
              Premium activewear for the woman you&apos;re becoming. Designed to
              make you feel strong, soft and certain — in the gym and far beyond
              it.
            </p>
            <div className="mt-8">
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-cream/50 mb-3">
                Join the inner circle
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Shop */}
          <nav className="lg:col-span-2" aria-label="Shop">
            <h3 className="font-sans text-[0.7rem] uppercase tracking-[0.22em] text-cream/50 mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/75 hover:text-cream link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Help */}
          <nav className="lg:col-span-2" aria-label="Help">
            <h3 className="font-sans text-[0.7rem] uppercase tracking-[0.22em] text-cream/50 mb-5">
              Help
            </h3>
            <ul className="space-y-3">
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/75 hover:text-cream link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.7rem] uppercase tracking-[0.22em] text-cream/50 mb-5">
              Reach us
            </h3>
            <ul className="space-y-3 text-sm text-cream/75">
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cream"
                >
                  <WhatsApp width={17} height={17} /> {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-cream link-underline"
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full border border-cream/20 hover:border-cream hover:bg-cream hover:text-ink transition-colors"
              >
                <Instagram />
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid place-items-center w-10 h-10 rounded-full border border-cream/20 hover:border-cream hover:bg-cream hover:text-ink transition-colors"
              >
                <WhatsApp />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.72rem] text-cream/45">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">
            Cash on delivery · Made in Morocco
          </p>
        </div>
      </div>
    </footer>
  );
}
