"use client";
import { useState } from "react";
import Link from "next/link";
import MenuCard from "@/components/MenuCard";
import PackageCard from "@/components/PackageCard";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import { menuCategories } from "@/lib/menu-data";
import { cateringPackages } from "@/lib/packages-data";

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<"packages" | "menu">("packages");
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;

  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark pt-16 pb-10">
        <div className="container-site">
          <p className="text-xs uppercase tracking-widest font-semibold text-olive mb-3">
            Catering Menu & Packs
          </p>
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mb-4">
            Fresh food for teams. Built to order.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/75 max-w-xl mb-8">
            Browse our catering packs or build from the full menu. Everything is made fresh
            in our Stellenbosch kitchen.
          </p>

          {/* Tabs */}
          <div className="flex gap-2 bg-white/10 rounded-full p-1 max-w-xs">
            {(["packages", "menu"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-4 rounded-full text-sm font-semibold capitalize transition-all ${
                  activeTab === tab
                    ? "bg-icy-cream text-kale-dark"
                    : "text-icy-cream/70 hover:text-icy-cream"
                }`}
              >
                {tab === "packages" ? "Catering Packs" : "Full Menu"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES TAB ── */}
      {activeTab === "packages" && (
        <section className="section-pad bg-icy-cream">
          <div className="container-site">
            <SectionIntro
              eyebrow="Catering packs"
              heading="Pick a pack. We handle the rest."
              body="Every pack is available as individually packed meals or shared platters. Minimum orders and pricing confirmed on request."
              align="left"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cateringPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <p className="text-sm text-kale-black/50 mb-4">
                Don't see exactly what you need? We build custom menus for training days,
                full-day events and recurring accounts.
              </p>
              <Link href="/contact" className="btn-primary">
                Request a Custom Pack
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── FULL MENU TAB ── */}
      {activeTab === "menu" && (
        <section className="section-pad bg-icy-cream">
          <div className="container-site">
            {/* Category nav */}
            <div className="flex gap-2 flex-wrap mb-10">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                    activeCategory === cat.id
                      ? "bg-kale-dark text-icy-cream border-kale-dark"
                      : "bg-white border-stone-200 text-kale-black/70 hover:border-olive"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Category header */}
            <div className="mb-8">
              <h2 className="stamp-heading text-2xl md:text-3xl text-kale-dark mb-2">
                {currentCategory.label}
              </h2>
              {currentCategory.description && (
                <p className="text-sm text-kale-black/60 max-w-xl">{currentCategory.description}</p>
              )}
            </div>

            {/* Wraps/bowls base note */}
            {currentCategory.id === "wraps-salads-bowls" && (
              <div className="bg-olive/10 border border-olive/25 rounded-2xl p-5 mb-8">
                <h3 className="font-display font-bold text-kale-dark text-sm mb-2">The Base System</h3>
                <p className="text-sm text-kale-black/70 mb-3">Every build is available as:</p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: "Wrap", desc: "Wholewheat tortilla" },
                    { name: "Salad", desc: "Greens, cucumber & cherry tomatoes" },
                    { name: "Bowl", desc: "Lentils, quinoa, bulgur wheat & barley" },
                  ].map((base) => (
                    <div key={base.name} className="bg-white rounded-xl px-4 py-2 border border-olive/20">
                      <span className="font-bold text-kale-dark text-sm">{base.name} — </span>
                      <span className="text-xs text-kale-black/60">{base.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Items grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {currentCategory.items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm text-kale-black/50 mb-4">
                Prices shown are placeholders. {/* TODO: add real pricing */}
                Contact us for corporate pricing and minimum order details.
              </p>
              <Link href="/contact" className="btn-primary">
                Request a Quote
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading="Not sure what to order?"
        subheading="Tell us your headcount, budget and the occasion. We'll put together the right menu."
        primaryLabel="Send a Catering Brief"
        primaryHref="/contact"
        secondaryLabel="How It Works"
        secondaryHref="/how-it-works"
      />
    </>
  );
}
// Note: metadata for this page is defined here as a workaround since the page uses "use client".
// For full SSR metadata, extract the page content into a Client Component and export metadata from this file.
