import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { LivePricingProvider } from "@/components/pricing/LivePricingProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { site } from "@/data/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

const DESCRIPTION =
  "Premium women's activewear blending femininity, performance and confidence — second-skin, squat-proof matching sets. Cash on delivery across Morocco, free delivery over 1000 MAD.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ATHLETICA WEAR — For The Woman You're Becoming",
    template: "%s — ATHLETICA WEAR",
  },
  description: DESCRIPTION,
  applicationName: site.name,
  keywords: [
    "activewear Morocco",
    "women's gym wear Morocco",
    "leggings Maroc",
    "squat proof leggings",
    "matching activewear sets",
    "tenue de sport femme Maroc",
    "cash on delivery clothing Morocco",
    "athletica wear",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: "ATHLETICA WEAR — For The Woman You're Becoming",
    description:
      "Premium women's activewear. Confidence starts here. Cash on delivery across Morocco.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ATHLETICA WEAR — premium women's activewear, cash on delivery across Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ATHLETICA WEAR — For The Woman You're Becoming",
    description:
      "Premium women's activewear. Confidence starts here. Cash on delivery across Morocco.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "shopping",
};

export const viewport = {
  themeColor: "#722f37",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Site-wide knowledge graph for search engines and AI answer engines.
// Entity (Organization) + site (WebSite) so "ATHLETICA WEAR" resolves to a
// real brand, with the right contact, socials and service area.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: "Athletica",
      url: site.url,
      logo: `${site.url}/brand/logo-original.jpg`,
      image: `${site.url}/og-image.jpg`,
      description: DESCRIPTION,
      email: site.email,
      sameAs: [site.instagram],
      areaServed: { "@type": "Country", name: "Morocco" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${site.whatsapp}`,
        contactType: "customer service",
        areaServed: "MA",
        availableLanguage: ["en", "fr", "ar"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: DESCRIPTION,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <LivePricingProvider>
          <CartProvider>
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </LivePricingProvider>
      </body>
    </html>
  );
}
