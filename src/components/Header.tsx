"use client";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "Catering", href: "/corporate-catering" },
  { label: "Menus", href: "/menu" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Office Lunches", href: "/office-lunches" },
  { label: "Schools", href: "/schools-campuses" },
  { label: "Corporate Accounts", href: "/corporate-accounts" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-icy-cream/95 backdrop-blur-sm border-b border-stone-200">
      <div className="container-site">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="stamp-heading text-xl md:text-2xl text-kale-dark group-hover:text-olive transition-colors">
              Rocco & Riley
            </span>
            <span className="text-xs text-sage font-body tracking-wide hidden sm:block">
              Hanger Management Solutions™
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body text-kale-black/80 hover:text-kale-dark transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary text-xs md:text-sm hidden sm:inline-flex"
            >
              Request Catering
            </Link>
            <button
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg hover:bg-stone-100 transition-colors"
              onClick={() => setOpen(!open)}
            >
              <span className="block w-5 h-0.5 bg-kale-dark mb-1" />
              <span className="block w-5 h-0.5 bg-kale-dark mb-1" />
              <span className="block w-5 h-0.5 bg-kale-dark" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-icy-cream border-t border-stone-200 px-4 pb-6 pt-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-body text-kale-black hover:text-olive transition-colors font-medium py-1"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 text-sm"
            >
              Request Catering
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
