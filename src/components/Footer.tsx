import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  {
    heading: "Catering",
    links: [
      { label: "Corporate Catering", href: "/corporate-catering" },
      { label: "Office Lunches", href: "/office-lunches" },
      { label: "Schools & Campuses", href: "/schools-campuses" },
      { label: "Coffee & Breakfast", href: "/coffee-breakfast" },
      { label: "Corporate Accounts", href: "/corporate-accounts" },
    ],
  },
  {
    heading: "Info",
    links: [
      { label: "Menu & Packs", href: "/menu" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact / Quote", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-kale-black text-icy-cream/80">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="stamp-heading text-2xl text-icy-cream mb-1">Rocco & Riley</p>
            <p className="text-xs text-sage mb-4 tracking-wide">Hanger Management Solutions™</p>
            <p className="text-sm leading-relaxed max-w-xs">
              Fresh corporate catering for offices, schools, campuses and businesses in
              Stellenbosch, Somerset West and Strand.
            </p>
            <div className="mt-6 flex flex-col gap-1 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-icy-cream transition-colors"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="hover:text-icy-cream transition-colors"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
            {/* Service area */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-sage mb-2">Serving</p>
              <p className="text-sm">
                Stellenbosch · Techno Park · Somerset West · Strand
              </p>
            </div>
          </div>

          {/* Nav columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <p className="text-xs uppercase tracking-widest text-sage mb-4">{col.heading}</p>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-icy-cream transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-icy-cream/40">
          <p>© {new Date().getFullYear()} Rocco & Riley. Locally made in Stellenbosch.</p>
          <p>Live Comfortably Conscious.</p>
        </div>
      </div>
    </footer>
  );
}
