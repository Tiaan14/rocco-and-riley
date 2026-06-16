import type { Metadata } from "next";
import Link from "next/link";
import PackageCard from "@/components/PackageCard";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import ServiceAreaBadge from "@/components/ServiceAreaBadge";
import BrandStamp from "@/components/BrandStamp";
import { cateringPackages } from "@/lib/packages-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Rocco & Riley | Corporate Catering Stellenbosch",
  description:
    "Fresh office catering for Stellenbosch teams. Boardroom breakfasts, team lunches, coffee runs and corporate accounts. Serving Stellenbosch, Techno Park, Somerset West and Strand.",
};

const trustStrip = [
  "Locally made in Stellenbosch",
  "Office-friendly packaging",
  "Breakfast, lunch & coffee",
  "Recurring accounts available",
  "Stellenbosch · Somerset West · Strand",
];

const formats = [
  { icon: "📦", label: "Individually packed meals" },
  { icon: "🫕", label: "Shared platters" },
  { icon: "🥐", label: "Breakfast boxes" },
  { icon: "🥗", label: "Wrap, salad & bowl bars" },
  { icon: "☕", label: "Coffee & drinks" },
  { icon: "🔁", label: "Recurring weekly lunches" },
];

const occasions = [
  { icon: "☀️", label: "Breakfast meetings" },
  { icon: "👔", label: "Boardroom lunches" },
  { icon: "📋", label: "Training days" },
  { icon: "🧑‍💼", label: "Staff lunches" },
  { icon: "🧊", label: "Grab-and-go fridges" },
  { icon: "☕", label: "Coffee runs" },
  { icon: "🏫", label: "School staff catering" },
  { icon: "🎓", label: "Campus events" },
];

const ingredients = [
  "Wholewheat wraps", "Greens & cucumber", "Cherry tomatoes", "Lentils & quinoa",
  "Bulgur wheat & barley", "Avo & feta", "Beetroot", "Basil pesto",
  "Sundried tomato pesto", "Hummus", "Black beans & corn", "Grilled chicken",
  "Beef & bacon", "Sweet potato", "Caramelised onion", "Honey mustard mayo",
  "Paprika mayo", "Sweet chilli", "Mild curry sauce", "Specialty coffee",
];

const howItWorks = [
  { step: "01", title: "Tell us who you're feeding", body: "Number of people, the occasion, dietary needs and delivery address. That's all we need to get started." },
  { step: "02", title: "Choose a pack or ask us to build one", body: "Pick from our catering packs or tell us your budget and preferences. We'll put something together that makes sense." },
  { step: "03", title: "We confirm everything", body: "Timing, dietary requirements, delivery logistics and the final brief. No surprises on the day." },
  { step: "04", title: "Food arrives labelled and ready", body: "Individual packs labelled by name or meal type. Shared platters set up for easy serving. You didn't have to cook anything." },
  { step: "05", title: "Your team eats. You look organised.", body: "That's it. No catering admin, no missing lunch, no one complaining they didn't know what's in the wrap." },
];

export default function HomePage() {
  const featuredPackages = cateringPackages.filter((p) => p.featured);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-kale-dark overflow-hidden">
        {/* Gingham overlay */}
        <div className="absolute inset-0 bg-gingham opacity-50" />

        <div className="container-site relative z-10 py-20 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            {/* Stamp badge */}
            <div className="mb-6">
              <BrandStamp text="Hanger Management Solutions™" variant="cream" rotate={-1} />
            </div>

            <h1 className="stamp-heading text-4xl md:text-6xl lg:text-7xl text-icy-cream leading-[0.95] mb-6">
              Fresh office catering for Stellenbosch teams who need lunch to just work.
            </h1>
            <p className="text-base md:text-xl text-icy-cream/80 mb-8 max-w-xl leading-relaxed">
              Rocco & Riley delivers fresh wraps, bowls, bagels, sandwiches, breakfasts, coffee
              and team meals across Stellenbosch, Somerset West and Strand. Built for boardrooms,
              training days, school staffrooms and business parks.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-olive text-base px-8 py-4">
                Request Catering
              </Link>
              <Link
                href="/menu"
                className="btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark text-base px-8 py-4"
              >
                View Catering Packs
              </Link>
            </div>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="hidden lg:block absolute right-0 top-0 h-full w-2/5 bg-olive/20">
          <div className="h-full flex items-center justify-center text-6xl opacity-20">🥗</div>
          {/* TODO: add editorial food photography here */}
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────── */}
      <div className="bg-olive text-white overflow-hidden">
        <div className="flex animate-none whitespace-nowrap">
          <div className="flex items-center">
            {[...trustStrip, ...trustStrip].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 px-8 py-3 text-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 flex-shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── HANGER MANAGEMENT SECTION ────────────────────── */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-olive mb-3">
                What we do
              </p>
              <h2 className="stamp-heading text-4xl md:text-5xl text-kale-dark mb-6">
                Hanger Management Solutions™
              </h2>
              <p className="text-base md:text-lg text-kale-black/70 leading-relaxed mb-6">
                Rocco & Riley helps teams stay fed, focused and slightly less dramatic before
                lunch. We specialise in practical, fresh and reliable catering for offices,
                schools, campuses and corporate teams across Stellenbosch and the Helderberg.
              </p>
              <p className="text-base md:text-lg text-kale-black/70 leading-relaxed mb-8">
                No national call-centre energy. No mystery logistics. Just local food, properly
                handled by people who know what office kitchens actually look like.
              </p>
              <Link href="/corporate-catering" className="btn-primary">
                See Corporate Catering
              </Link>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {[
                { label: "Boardroom-friendly", sub: "Spreadsheet-proof." },
                { label: "Reliably delivered", sub: "On time, every time." },
                { label: "Locally made", sub: "Stellenbosch kitchen." },
                { label: "Recurring accounts", sub: "Less admin, same lunch." },
              ].map((item) => (
                <div key={item.label} className="bg-white border border-stone-200 rounded-2xl p-4 text-center">
                  <p className="font-display font-bold text-sm text-kale-dark mb-1">{item.label}</p>
                  <p className="text-xs text-kale-black/50">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OCCASIONS ────────────────────────────────────── */}
      <section className="section-pad bg-gingham bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="Built for the way local teams actually eat"
            heading="Whatever the occasion, we've got a format."
            body="From early morning briefings to Friday burger situations — Rocco & Riley fits the meeting, not the other way around."
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {occasions.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 text-center shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-3 block">{item.icon}</span>
                <p className="font-display font-bold text-sm text-kale-dark">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMAT OPTIONS ───────────────────────────────── */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro
            eyebrow="Choose your format"
            heading="Six ways to feed a team."
            body="Pick the format that suits the occasion. Mix and match if needed. We'll handle the rest."
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {formats.map((f) => (
              <div
                key={f.label}
                className="bg-white/10 border border-white/20 rounded-2xl p-5 text-center hover:bg-white/15 transition-colors"
              >
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <p className="font-display font-bold text-sm text-icy-cream">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU / INGREDIENTS ──────────────────────────── */}
      <section className="section-pad terrazzo-accent">
        <div className="container-site">
          <SectionIntro
            eyebrow="Real ingredients, real kitchen"
            heading="Menu built from real Rocco & Riley ingredients."
            body="Everything on the catering menu comes from the same kitchen and ingredient system that Rocco & Riley already runs every day."
          />
          <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto mb-10">
            {ingredients.map((ing) => (
              <span
                key={ing}
                className="bg-white border border-stone-200 text-kale-black text-xs font-medium px-3 py-1.5 rounded-full shadow-sm"
              >
                {ing}
              </span>
            ))}
          </div>
          <div className="text-center">
            <Link href="/menu" className="btn-primary">
              See Full Catering Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ─────────────────────────────────── */}
      <section className="section-pad bg-olive/10">
        <div className="container-site">
          <SectionIntro
            eyebrow="Local delivery, not mystery logistics"
            heading="We only serve our actual neighbourhood."
            body="That means tighter control, fresher food and fewer excuses. If you're outside our delivery area, we'll tell you — we won't try to make it work badly."
          />
          <div className="flex flex-wrap gap-4 justify-center">
            {siteConfig.serviceAreas.map((area) => (
              <ServiceAreaBadge key={area.name} name={area.name} description={area.description} />
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR PACKAGES ─────────────────────────────── */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <SectionIntro
              eyebrow="Popular catering packs"
              heading="Pick a pack. We'll handle the rest."
              align="left"
            />
            <Link href="/menu" className="btn-secondary flex-shrink-0 self-start sm:self-auto">
              See All Packs
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro
            eyebrow="How it works"
            heading="Five steps and done."
            body="Corporate catering is mostly won or lost before the food arrives. We build our process around that."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative flex flex-col items-start md:items-center">
                {/* Connector line */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-1/2 w-full h-px bg-olive/30" />
                )}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-olive text-white flex items-center justify-center font-display font-black text-sm mb-4 relative z-10">
                  {step.step}
                </div>
                <div className="md:text-center px-2">
                  <h3 className="font-display font-bold text-base text-icy-cream mb-2">{step.title}</h3>
                  <p className="text-sm text-icy-cream/60 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/how-it-works" className="btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark">
              Full Details: How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* ── CORPORATE ACCOUNTS TEASER ────────────────────── */}
      <section className="section-pad bg-milkshake-pink/20">
        <div className="container-site">
          <div className="max-w-2xl mx-auto text-center">
            <BrandStamp text="Recurring Accounts" variant="kale" rotate={1} />
            <h2 className="stamp-heading text-4xl md:text-5xl text-kale-dark mt-6 mb-4">
              Recurring lunches without recurring admin.
            </h2>
            <p className="text-base md:text-lg text-kale-black/65 mb-8">
              Set up a corporate account and your team gets the same great food every week — without
              anyone placing the same chaotic order every Monday morning.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/corporate-accounts" className="btn-primary">
                Start a Corporate Account
              </Link>
              <Link href="/office-lunches" className="btn-secondary">
                See Recurring Lunch Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEAD CAPTURE CTA ─────────────────────────────── */}
      <CTASection
        heading="Need to feed a team this week?"
        subheading="Send us your catering brief. We'll confirm timing, dietary needs and the cleanest way to feed your people."
        primaryLabel="Send Catering Brief"
        primaryHref="/contact"
        secondaryLabel="View Catering Packs"
        secondaryHref="/menu"
        dark
      />
    </>
  );
}
