import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";
import { menuCategories } from "@/lib/menu-data";
import MenuCard from "@/components/MenuCard";

export const metadata: Metadata = {
  title: "Coffee & Breakfast Catering Stellenbosch",
  description:
    "Coffee runs, breakfast catering and morning pastry drops for Stellenbosch offices and schools. Specialty coffee, breakfast wraps, smoothies and pastries.",
};

const coffeeItems = menuCategories.find((c) => c.id === "coffee-drinks")!.items;
const smoothieItems = menuCategories.find((c) => c.id === "smoothies")!.items;
const breakfastItems = menuCategories.find((c) => c.id === "breakfast")!.items;

const formats = [
  { icon: "☕", title: "Group coffee order", body: "We take the full coffee order for your meeting — flat whites, cappuccinos, americanos, chai lattes, red cappuccinos and more. Delivered on time, in carrying trays." },
  { icon: "🥐", title: "Coffee & pastry drop", body: "Coffee plus a selection of freshly baked pastries. The highest-impact low-effort catering decision available to an office manager." },
  { icon: "🌯", title: "Breakfast wraps & buns", body: "Egg, bacon, cheese and avo in a fresh wrap or bun. Individually packed, labelled and easy to eat at a desk or in a boardroom." },
  { icon: "🥤", title: "Smoothies", body: "Fresh smoothies for morning meetings, training days or clients who don't drink coffee. Five options. All good." },
  { icon: "📦", title: "Full breakfast box", body: "The complete breakfast experience — egg, bacon, toast, tomato — in an individual box. For meetings that actually require real food." },
  { icon: "🎓", title: "Staffroom coffee & brekkie", body: "A standing coffee and breakfast run for school or campus staffrooms. Set a day and time — we'll be there." },
];

export default function CoffeeBreakfastPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad relative overflow-hidden">
        <div className="absolute inset-0 bg-gingham opacity-40" />
        <div className="container-site relative z-10">
          <BrandStamp text="Coffee & Breakfast" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-4 max-w-2xl">
            Start the meeting with coffee and breakfast and suddenly everyone has fewer opinions.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/80 max-w-xl mb-8">
            Specialty coffee, fresh breakfast wraps, pastries and smoothies for early starts,
            client meetings, training days and school staffrooms.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="btn-olive">Order Coffee & Breakfast</Link>
            <Link href="/menu" className="btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark">
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="How we do it"
            heading="Six ways to do breakfast properly."
            body="Pick one or combine them. Everything is available as a standalone order or as part of a larger catering package."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {formats.map((f) => (
              <div key={f.title} className="card p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-display font-bold text-kale-dark text-base mb-2">{f.title}</h3>
                <p className="text-sm text-kale-black/65 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coffee menu */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro
            eyebrow="The coffee menu"
            heading="Specialty coffee for offices."
            body="Truth-style specialty coffee prepared and delivered for your group. All the standards, plus alternatives for the non-coffee crowd."
            light
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {coffeeItems.map((item) => (
              <div key={item.id} className="bg-white/10 border border-white/20 rounded-xl p-3 text-center">
                <p className="font-display font-bold text-icy-cream text-sm">{item.name}</p>
                <p className="text-xs text-icy-cream/50 mt-1">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smoothies */}
      <section className="section-pad bg-milkshake-pink/20">
        <div className="container-site">
          <SectionIntro
            eyebrow="Smoothies"
            heading="Fresh smoothies for the team."
            body="Five options. Made fresh. Great alongside coffee or on their own."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {smoothieItems.map((item) => (
              <div key={item.id} className="card p-4 text-center">
                <span className="text-2xl mb-2 block">🥤</span>
                <h4 className="font-display font-bold text-kale-dark text-sm">{item.name}</h4>
                <p className="text-xs text-kale-black/55 mt-1">{item.description}</p>
                <p className="text-xs font-semibold text-olive mt-2">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breakfast menu */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro eyebrow="Breakfast catering" heading="The breakfast menu." align="left" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {breakfastItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Need coffee and breakfast delivered?"
        subheading="Tell us headcount, delivery time and what you need. We'll confirm the rest."
        primaryLabel="Place a Coffee & Breakfast Order"
        primaryHref="/contact"
        secondaryLabel="See Full Menu"
        secondaryHref="/menu"
        dark
      />
    </>
  );
}
