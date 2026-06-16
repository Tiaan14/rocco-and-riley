import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "Corporate Catering Stellenbosch",
  description:
    "Corporate catering for offices, boardrooms, training days and business parks in Stellenbosch, Somerset West and Strand. Fresh food, reliable delivery, no admin headaches.",
};

const whatWeCater = [
  { icon: "👔", label: "Board meetings", desc: "Individually packed, labelled and boardroom-ready." },
  { icon: "🤝", label: "Client lunches", desc: "Food that makes you look like you planned this months ago." },
  { icon: "📋", label: "Workshops & training", desc: "A full-day spread keeps people fed and marginally less grumpy." },
  { icon: "🎉", label: "Staff appreciation days", desc: "The kind of lunch that generates goodwill for approximately one week." },
  { icon: "🏢", label: "Monthly team lunches", desc: "Recurring. Reliable. No one has to organise it every time." },
  { icon: "📱", label: "Office induction days", desc: "New starters deserve better than vending machine crisps." },
  { icon: "☀️", label: "Breakfast meetings", desc: "Coffee and breakfast before 9am. We can do that." },
  { icon: "🧊", label: "Grab-and-go fridges", desc: "Stocked fridge of fresh individually wrapped meals for daily office use." },
];

const whyUsReasons = [
  { label: "Locally made", body: "Made in Stellenbosch, not shipped from a central facility in Johannesburg. That matters for freshness." },
  { label: "Individually packed", body: "Every meal labelled with name or meal type. No one has to guess what's in their wrap." },
  { label: "Dietary management", body: "We track dietary requirements and label everything accordingly. Tell us once, we remember." },
  { label: "Reliable timing", body: "We work to your delivery window, not the other way around." },
  { label: "Recurring accounts", body: "Set up a corporate account and stop placing the same order every week." },
  { label: "No national-call-centre energy", body: "You deal with real people who know the area. If there's an issue, it gets resolved — not escalated." },
];

export default function CorporateCateringPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad relative overflow-hidden">
        <div className="absolute inset-0 bg-gingham opacity-40" />
        <div className="container-site relative z-10">
          <div className="max-w-3xl">
            <BrandStamp text="Corporate Catering" variant="cream" rotate={-1} />
            <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-6">
              Corporate catering without the corporate blandness.
            </h1>
            <p className="text-base md:text-xl text-icy-cream/80 mb-8 max-w-xl leading-relaxed">
              Fresh, reliable catering for Stellenbosch offices, business parks and corporate
              teams. Boardroom-friendly food that keeps the room awake and the manager looking
              competent.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-olive">Request Catering Brief</Link>
              <Link href="/menu" className="btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark">
                See Catering Packs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best for */}
      <section className="bg-milkshake-pink/15 py-8">
        <div className="container-site text-center">
          <p className="text-sm text-kale-black/70 max-w-2xl mx-auto">
            <span className="font-semibold text-kale-dark">Best for: </span>
            board meetings, client lunches, workshops, staff appreciation days, training rooms,
            monthly team lunches and teams who forgot to plan lunch until it became everyone's
            problem.
          </p>
        </div>
      </section>

      {/* What we cater */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="What we cater"
            heading="From boardrooms to business parks."
            body="Any occasion where a group of people needs to eat and someone has to organise it — that's us."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whatWeCater.map((item) => (
              <div key={item.label} className="card p-5 hover:shadow-md transition-shadow">
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <h3 className="font-display font-bold text-sm text-kale-dark mb-1">{item.label}</h3>
                <p className="text-xs text-kale-black/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual vs platters */}
      <section className="section-pad bg-gingham bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="Format options"
            heading="Individual meals or shared platters?"
            body="Both work. The right answer depends on the occasion and the table."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="card p-7 border-2 border-olive/40">
              <h3 className="stamp-heading text-xl text-kale-dark mb-3">Individually Packed</h3>
              <ul className="space-y-2 mb-4">
                {["Labelled by name or meal type", "No serving admin", "Clear dietary labelling", "Office-safe and hygienic", "Best for 8–80 people"].map(pt => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-kale-black/70">
                    <span className="text-olive mt-0.5">✓</span>{pt}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-kale-black/50 italic">Best for: boardrooms, training days, induction days</p>
            </div>
            <div className="card p-7">
              <h3 className="stamp-heading text-xl text-kale-dark mb-3">Shared Platters</h3>
              <ul className="space-y-2 mb-4">
                {["More social, more variety", "Easier for casual lunches", "Great for smaller groups", "Mix of options on one table", "Best for 10–50 people"].map(pt => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-kale-black/70">
                    <span className="text-olive mt-0.5">✓</span>{pt}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-kale-black/50 italic">Best for: team lunches, social events, Friday food</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why use us */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro eyebrow="Why offices use us" heading="Six reasons. All practical." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUsReasons.map((reason) => (
              <div key={reason.label} className="bg-white/10 border border-white/15 rounded-2xl p-6">
                <h3 className="font-display font-bold text-icy-cream text-base mb-2">{reason.label}</h3>
                <p className="text-icy-cream/65 text-sm leading-relaxed">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dietary */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site max-w-2xl mx-auto text-center">
          <SectionIntro
            eyebrow="Dietary requirements"
            heading="We handle dietary needs properly."
            body="Tell us your dietary requirements when you place the order. We label everything clearly so there's no guessing at the table and no one accidentally eats something they shouldn't."
          />
          <div className="flex flex-wrap gap-2 justify-center">
            {["Vegetarian", "Dairy-free", "Gluten-free options", "High-protein builds", "Halaal (confirm availability)", "No nuts (on request)"].map(tag => (
              <span key={tag} className="bg-olive/15 text-kale-dark text-xs font-semibold px-3 py-1.5 rounded-full border border-olive/20">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-kale-black/40 mt-6">
            {/* TODO: confirm halaal certification status with kitchen */}
            Always confirm dietary needs in your catering brief. Some dietary requirements may
            limit available options.
          </p>
        </div>
      </section>

      {/* Service area + delivery */}
      <section className="section-pad bg-sage/20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-olive mb-3">Delivery area</p>
              <h2 className="stamp-heading text-3xl md:text-4xl text-kale-dark mb-4">
                We know our neighbourhood.
              </h2>
              <p className="text-base text-kale-black/70 mb-6 leading-relaxed">
                Rocco & Riley delivers to Stellenbosch, Techno Park, Somerset West and Strand.
                We don't pretend to do more than we can handle well. That's why the food
                arrives on time and in good condition.
              </p>
              <ul className="space-y-2 mb-6">
                {["Stellenbosch CBD and surrounds", "Techno Park business estate", "Somerset West CBD and business areas", "Strand commercial areas", "Nearby business parks by prior arrangement"].map(area => (
                  <li key={area} className="flex items-start gap-2 text-sm text-kale-black/70">
                    <span className="text-olive">📍</span>{area}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-kale-dark/5 rounded-2xl p-8 flex items-center justify-center aspect-square max-w-sm mx-auto">
              {/* TODO: add a simple local map or illustrated delivery zone graphic */}
              <div className="text-center">
                <p className="text-6xl mb-4">🗺️</p>
                <p className="text-sm text-kale-black/50">Local delivery map</p>
                <p className="text-xs text-kale-black/30 mt-1">Stellenbosch · Somerset West · Strand</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to brief us?"
        subheading="Tell us your headcount, the occasion and when you need it. We'll confirm the rest."
        primaryLabel="Request Catering"
        primaryHref="/contact"
        secondaryLabel="Start a Corporate Account"
        secondaryHref="/corporate-accounts"
        dark
      />
    </>
  );
}
