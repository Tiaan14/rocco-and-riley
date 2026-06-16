import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "Corporate Accounts | Stellenbosch Office Catering",
  description:
    "Corporate catering accounts for Stellenbosch offices and businesses. Monthly invoicing, saved dietary preferences, recurring orders and department-level management.",
};

const features = [
  {
    icon: "📋",
    title: "Monthly account setup",
    body: "One account for your office. Monthly invoicing. No need to pay per order or chase receipts from the team.",
  },
  {
    icon: "👤",
    title: "Approved office contacts",
    body: "Designate who can place orders. Set spending limits by person or department if needed.",
  },
  {
    icon: "🔁",
    title: "Recurring order templates",
    body: "Save your regular orders. Weekly team lunch? Friday burgers? Set it once and it runs.",
  },
  {
    icon: "🥜",
    title: "Saved dietary requirements",
    body: "Your team's dietary preferences, allergies and notes saved against the account. We apply them automatically.",
  },
  {
    icon: "🏢",
    title: "Department-based ordering",
    body: "Multiple departments can order through the same account. We track separately for invoicing if needed.",
  },
  {
    icon: "🧾",
    title: "Invoice-friendly process",
    body: "Monthly consolidated invoice, itemised by order. Works with standard accounts payable processes.",
  },
  {
    icon: "📦",
    title: "Custom office menu",
    body: "We can build a fixed or rotating menu specifically for your team based on preferences, dietary needs and budget.",
  },
  {
    icon: "📞",
    title: "Dedicated contact person",
    body: "A real person at Rocco & Riley who knows your account. Not a ticket number.",
  },
];

const howToStart = [
  { n: "1", t: "Send us your account brief", b: "Company name, number of staff, typical catering needs, delivery area and billing contact." },
  { n: "2", t: "We set up the account", b: "Agree on terms, invoicing cycle, order process and who can place orders." },
  { n: "3", t: "Place your first order", b: "Use the agreed process — email, WhatsApp or a recurring order template." },
  { n: "4", t: "Receive a monthly invoice", b: "Consolidated and itemised. Accounts payable will know exactly what it's for." },
];

export default function CorporateAccountsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad relative overflow-hidden">
        <div className="absolute inset-0 bg-gingham opacity-40" />
        <div className="container-site relative z-10">
          <BrandStamp text="Corporate Accounts" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-4 max-w-2xl">
            One account. All your team's catering. One invoice at the end of the month.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/80 max-w-xl mb-8">
            Set up a Rocco & Riley corporate account and your office gets a streamlined catering
            process, saved preferences, recurring orders and monthly invoicing — without the admin
            overhead.
          </p>
          <Link href="/contact?type=corporate-account" className="btn-olive text-base px-8 py-4">
            Set Up a Corporate Account
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="What's included"
            heading="Everything a real office needs."
            body="Corporate accounts are designed for offices that order regularly and don't want to reinvent the wheel every time."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card p-5 hover:shadow-md transition-shadow">
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h3 className="font-display font-bold text-kale-dark text-sm mb-2">{f.title}</h3>
                <p className="text-xs text-kale-black/65 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section-pad bg-sage/20">
        <div className="container-site max-w-3xl mx-auto">
          <SectionIntro eyebrow="Is this for you?" heading="Corporate accounts suit you if…" />
          <div className="space-y-3">
            {[
              "You order catering more than once a month",
              "You want a fixed process and regular invoice",
              "Your team has recurring dietary requirements that need to be tracked",
              "You have multiple people who might need to place orders",
              "You want a rotating weekly or monthly menu rather than placing fresh orders each time",
              "You're a school or campus looking for a structured ongoing catering relationship",
              "You want someone to actually know your account without having to re-explain it every time",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl px-5 py-3 shadow-sm border border-stone-100">
                <span className="text-olive font-bold flex-shrink-0 mt-0.5">✓</span>
                <p className="text-sm text-kale-black/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="section-pad bg-kale-dark">
        <div className="container-site">
          <SectionIntro eyebrow="Getting started" heading="Four steps to a running account." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {howToStart.map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-12 h-12 rounded-full bg-olive text-white flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-icy-cream text-base mb-2">{step.t}</h3>
                <p className="text-sm text-icy-cream/60 leading-relaxed">{step.b}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact?type=corporate-account" className="btn-olive text-base px-8 py-4">
              Set Up a Corporate Account
            </Link>
          </div>
        </div>
      </section>

      {/* Note on terms */}
      <section className="bg-icy-cream py-8">
        <div className="container-site max-w-2xl mx-auto text-center">
          <p className="text-sm text-kale-black/50 leading-relaxed">
            {/* TODO: add actual account terms, payment terms and credit limits */}
            Corporate account terms, payment cycles and credit limits are confirmed during account
            setup. Contact us to discuss what works for your business.
          </p>
        </div>
      </section>

      <CTASection
        heading="Ready to set up your account?"
        subheading="Send us your company details and we'll have your account up and running quickly."
        primaryLabel="Start a Corporate Account"
        primaryHref="/contact"
        secondaryLabel="See Recurring Lunch Plans"
        secondaryHref="/office-lunches"
      />
    </>
  );
}
