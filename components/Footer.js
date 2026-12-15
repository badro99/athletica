import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { site } from "@/data/config";
import { Instagram, WhatsApp } from "./Icons";

const shopLinks = [
  { label: "Shop all", href: "/shop" },
  { label: "F/W 26", href: "/collections/fw-26" },
  { label: "S/S 26", href: "/collections/ss-26" },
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

          {/* Contact — WhatsApp is how we take and confirm every order */}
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
              <li className="text-cream/55">
                Order &amp; chat with us on WhatsApp — we confirm every order
                before it ships.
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
          <a
            href="https://kiwi-os.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-cream/80 transition-colors"
            aria-label="Powered by Kiwi Commerce"
          >
            <span>Powered by</span>
            <KiwiCommerceMark className="w-4 h-4 text-cream/60" />
            <span className="font-medium tracking-wide text-cream/65">
              Kiwi Commerce
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

// Small monochrome "kiwi slice" mark for the powered-by credit. Inherits
// currentColor so it always matches the footer text colour.
function KiwiCommerceMark({ className = "" }) {
  const seeds = [
    [16.3, 12],
    [15.04, 15.04],
    [12, 16.3],
    [8.96, 15.04],
    [7.7, 12],
    [8.96, 8.96],
    [12, 7.7],
    [15.04, 8.96],
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      width="16"
      height="16"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="6.4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      {seeds.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="0.75" fill="currentColor" />
      ))}
    </svg>
  );
}
