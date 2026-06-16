import type { Metadata } from "next";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  metadataBase: new URL(siteConfig.seo.siteUrl),
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630, alt: "Rocco & Riley Corporate Catering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.seo.ogImage],
  },
  keywords: [
    "corporate catering Stellenbosch",
    "office catering Stellenbosch",
    "catering Techno Park Stellenbosch",
    "business lunch catering Stellenbosch",
    "staff lunch catering Stellenbosch",
    "breakfast catering Stellenbosch",
    "catering Somerset West",
    "catering Strand",
    "school catering Stellenbosch",
    "corporate lunch delivery Stellenbosch",
  ],
  robots: { index: true, follow: true },
};

// ── LocalBusiness + CateringService schema ──────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "FoodEstablishment"],
      "@id": `${siteConfig.seo.siteUrl}/#business`,
      name: siteConfig.name,
      url: siteConfig.seo.siteUrl,
      telephone: siteConfig.contact.phone, // TODO: update with real number
      email: siteConfig.contact.email,
      description: siteConfig.seo.defaultDescription,
      slogan: siteConfig.tagline,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Stellenbosch",
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -33.9321, // Stellenbosch approximate
        longitude: 18.8602,
      },
      areaServed: [
        { "@type": "City", name: "Stellenbosch" },
        { "@type": "City", name: "Somerset West" },
        { "@type": "City", name: "Strand" },
      ],
      servesCuisine: ["Corporate Catering", "Office Lunch", "Breakfast Catering"],
      priceRange: "$$",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:00", // TODO: confirm actual hours
          closes: "17:00",
        },
      ],
    },
    {
      "@type": "Service",
      name: "Corporate Catering Stellenbosch",
      provider: { "@id": `${siteConfig.seo.siteUrl}/#business` },
      serviceType: "CateringService",
      areaServed: [
        { "@type": "City", name: "Stellenbosch" },
        { "@type": "City", name: "Somerset West" },
        { "@type": "City", name: "Strand" },
      ],
      description:
        "Fresh corporate catering for offices, schools, campuses and businesses. Boardroom breakfasts, team lunches, coffee runs and recurring accounts.",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* ── Sticky mobile CTA ── */}
        <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-kale-dark border-t border-white/10 px-4 py-3 flex gap-3">
          <a
            href="/contact"
            className="flex-1 text-center bg-olive text-white font-semibold text-sm py-3 rounded-full"
          >
            Request Catering
          </a>
          <a
            href="/menu"
            className="flex-1 text-center border border-white/30 text-icy-cream font-semibold text-sm py-3 rounded-full"
          >
            View Menus
          </a>
        </div>
      </body>
    </html>
  );
}
