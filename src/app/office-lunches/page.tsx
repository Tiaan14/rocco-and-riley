import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "Recurring Office Lunches Stellenbosch",
  description:
    "Weekly team lunches and recurring corporate lunch plans for Stellenbosch offices. Set it up once, eat every week. No admin headaches.",
};

const plans = [
  {
    name: "Weekly Team Lunch",
    desc: "A weekly lunch for your whole team. Menu rotates automatically. Same day, same time, every week.",
    freq: "Weekly",
    icon: "🗓️",
  },
  {
    name: "Twice-Weekly Office Drop",
    desc: "Two deliveries per week for offices that want more consistent fresh food access.",
    freq: "Twice weekly",
    icon: "🔁",
  },
  {
    name: "Monthly Staff Lunch",
    desc: "One proper team lunch per month. Great for check-ins, team days and staff appreciation.",
    freq: "Monthly",
    icon: "📅",
  },
  {
    name: "Friday Burger Lunch",
    desc: "Weekly Friday burgers. Standing order. Team morale maintained.",
    freq: "Weekly",
    icon: "🍔",
  },
  {
    name: "Rotating Wrap & Bowl Menu",
    desc: "A rotating weekly menu of wraps, salads and bowls. No one gets bored. Dietary preferences saved.",
    freq: "Weekly",
    icon: "🔄",
  },
  {
    name: "Grab-and-Go Fridge Restock",
    desc: "We restock your office fridge with fresh individually packed meals. Grab one, eat, carry on.",
    freq: "Daily / as needed",
    icon: "🧊",
  },
];

const benefits = [
  { icon: "💸", title: "Predictable spend", body: "Fixed weekly or monthly cost. No surprise bills." },
  { icon: "🔄", title: "Rotating menu", body: "Different options each week so nobody has to eat the same wrap four Tuesdays in a row." },
  { icon: "📉", title: "Fewer admin messages", body: "Once the account is set up, you don't have to place the same order every week." },
  { icon: "🥜", title: "Dietary preferences saved", body: "We remember who's dairy-free and who needs the vegetarian option. You don't have to remind us." },
  { icon: "🧾", title: "Monthly invoicing available", body: "One invoice at the end of the month. Works with most corporate accounts processes." },
  { icon: "🍕", title: "Better than another pizza panic", body: "You know what happens when lunch organisation gets left to the last person who remembered it existed." },
];

export default function OfficeLunchesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad relative overflow-hidden">
        <div className="absolute inset-0 bg-gingham opacity-40" />
        <div className="container-site relative z-10">
          <BrandStamp text="Recurring Office Lunches" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-4 max-w-2xl">
            Weekly team lunches, handled.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/80 max-w-xl mb-8">
            A recurring lunch plan for offices that want reliable weekly food without placing
            the same chaotic order every time. Set it up once. Eat every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="btn-olive">Set Up Recurring Lunches</Link>
            <Link href="/corporate-accounts" className="btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark">
              See Corporate Accounts
            </Link>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-milkshake-pink/20 py-10">
        <div className="container-site max-w-2xl mx-auto text-center">
          <p className="text-base md:text-lg text-kale-black/70 leading-relaxed">
            "What's everyone having for lunch?" is a question that takes 45 minutes and a WhatsApp
            group to resolve, generates three separate orders from different places, and still results
            in someone getting the wrong thing.{" "}
            <span className="font-semibold text-kale-dark">There's a better way.</span>
          </p>
        </div>
      </section>

      {/* Plan options */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="Recurring lunch plans"
            heading="Six ways to make lunch a non-event."
            body="Pick a plan that fits your team's rhythm. We handle the rest on the agreed schedule."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <div key={plan.name} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <span className="text-3xl flex-shrink-0">{plan.icon}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-kale-dark text-base">{plan.name}</h3>
                    </div>
                    <span className="text-xs font-semibold text-olive bg-olive/10 px-2 py-0.5 rounded-full">{plan.freq}</span>
                    <p className="text-sm text-kale-black/65 mt-2 leading-relaxed">{plan.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro eyebrow="Why recurring works" heading="Six actual benefits." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-4">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-icy-cream text-base mb-1">{b.title}</h3>
                  <p className="text-sm text-icy-cream/65 leading-relaxed">{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works for recurring */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site max-w-3xl mx-auto">
          <SectionIntro eyebrow="Getting started" heading="One conversation. Then it just runs." />
          <ol className="space-y-6">
            {[
              { n: "1", t: "Tell us your team size and delivery day", b: "How many people, what day works best, what time and which format." },
              { n: "2", t: "Confirm dietary requirements", b: "We save this. Vegetarian, dairy-free, high-protein builds — whatever the team needs." },
              { n: "3", t: "Choose a menu format", b: "Rotating wraps and bowls, fixed menu, platters or individual packs — your call." },
              { n: "4", t: "We set up the account", b: "Corporate account details, invoicing info and a contact person for changes." },
              { n: "5", t: "Food shows up. Every week.", b: "No reminders needed. No weekly ordering. Just lunch, reliably." },
            ].map((step) => (
              <li key={step.n} className="flex gap-5">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-olive text-white flex items-center justify-center font-bold text-sm">
                  {step.n}
                </span>
                <div className="pt-1">
                  <h3 className="font-display font-bold text-kale-dark text-base mb-1">{step.t}</h3>
                  <p className="text-sm text-kale-black/65">{step.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        heading="Ready to set up weekly team lunches?"
        subheading="Send us a brief and we'll come back with a recurring lunch plan that fits your team."
        primaryLabel="Set Up Recurring Lunches"
        primaryHref="/contact"
        secondaryLabel="See Corporate Accounts"
        secondaryHref="/corporate-accounts"
        dark
      />
    </>
  );
}
