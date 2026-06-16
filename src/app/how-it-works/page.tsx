import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How Rocco & Riley corporate catering works. Simple ordering, labelled delivery and zero admin. Serving Stellenbosch, Somerset West and Strand.",
};

const steps = [
  {
    n: "01",
    title: "Tell us who you're feeding",
    body: "Headcount, occasion, date, delivery address and any dietary requirements. Email, WhatsApp or the quote form — whichever is easier.",
    detail: "The more context the better. Training day for 60? Board lunch for 12? Recurring weekly lunch for a team of 20? All of it helps us get the first quote right.",
  },
  {
    n: "02",
    title: "Choose a pack or ask us to build one",
    body: "Pick from our catering packs or tell us your budget, preferences and constraints. We'll put something together that fits.",
    detail: "Custom menus are available for full-day training, mixed dietary groups, school events and recurring accounts. Just tell us what you're working with.",
  },
  {
    n: "03",
    title: "We confirm everything",
    body: "We come back with a confirmed menu, pricing, delivery window and any notes. No surprises on delivery day.",
    detail: "We'll flag any items that can't be done, suggest alternatives and confirm dietary handling before the order is locked.",
  },
  {
    n: "04",
    title: "Food arrives labelled and ready",
    body: "Individually packed meals arrive labelled by name or meal type. Shared platters arrive ready to set up. You did not have to cook anything.",
    detail: "Packaging is office-friendly. Nothing arrives looking like it was transported in a bin bag. Labels are clear. Dietary items are marked.",
  },
  {
    n: "05",
    title: "Your team eats. You look organised.",
    body: "That's the whole thing. No last-minute calls, no missing meals, no one standing at a table wondering what's in the wrap.",
    detail: "For recurring orders, this process becomes even simpler — dietary preferences are saved, the menu rotates automatically and invoicing runs monthly.",
  },
];

const logistics = [
  {
    label: "Minimum order",
    value: "Placeholder — to be confirmed", // TODO: set actual minimum order value
    note: "Minimum order guidance varies by pack and delivery area. Confirm with us.",
  },
  {
    label: "Lead time",
    value: "Placeholder — ideally 48 hours+", // TODO: confirm lead time with kitchen
    note: "Last-minute orders: ask us. If we can make it happen, we will.",
  },
  {
    label: "Delivery fee",
    value: "Confirm on quote", // TODO: set delivery fee structure
    note: "Delivery fee depends on area and order size.",
  },
  {
    label: "Payment",
    value: "EFT / account", // TODO: confirm payment terms and methods
    note: "Corporate accounts can be invoiced monthly.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad">
        <div className="container-site">
          <BrandStamp text="How It Works" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-4 max-w-2xl">
            Five steps and you're done.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/75 max-w-xl">
            Corporate catering is mostly won or lost before the food arrives. Timing, labelling,
            packaging and clear communication matter. We build our catering around that.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <div className="max-w-3xl mx-auto space-y-12">
            {steps.map((step, i) => (
              <div key={step.n} className="flex gap-6 md:gap-8">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-kale-dark text-icy-cream flex items-center justify-center font-display font-black text-base">
                  {step.n}
                </div>
                <div className="pt-2">
                  <h2 className="stamp-heading text-xl md:text-2xl text-kale-dark mb-2">
                    {step.title}
                  </h2>
                  <p className="text-base text-kale-black/70 mb-3">{step.body}</p>
                  <p className="text-sm text-kale-black/50 leading-relaxed bg-olive/8 rounded-xl px-4 py-3 border-l-2 border-olive">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics */}
      <section className="section-pad bg-sage/20">
        <div className="container-site">
          <SectionIntro
            eyebrow="The practical details"
            heading="Logistics, handled."
            body="The parts that make catering work — or don't."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {logistics.map((item) => (
              <div key={item.label} className="card p-5">
                <p className="text-xs uppercase tracking-widest text-olive mb-1 font-semibold">{item.label}</p>
                <p className="font-display font-bold text-kale-dark text-sm mb-2">{item.value}</p>
                <p className="text-xs text-kale-black/50 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site max-w-3xl mx-auto">
          <SectionIntro
            eyebrow="Packaging & labelling"
            heading="Office-ready from the moment it arrives."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: "Individual packs", body: "Each meal is packaged individually, labelled by name or meal type and easy to distribute without serving equipment." },
              { title: "Clear dietary labels", body: "Vegetarian, dairy-free and other dietary items are clearly marked on the packaging. No guesswork at the table." },
              { title: "Office-friendly packaging", body: "Sturdy, leak-resistant packaging that survives the drive and looks presentable on a boardroom table or training table." },
            ].map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-display font-bold text-kale-dark text-base mb-2">{item.title}</h3>
                <p className="text-sm text-kale-black/65 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to place an order?"
        subheading="Send us your brief and we'll confirm everything before the food is made."
        primaryLabel="Send Catering Brief"
        primaryHref="/contact"
        secondaryLabel="See Catering Packs"
        secondaryHref="/menu"
        dark
      />
    </>
  );
}
