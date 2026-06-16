import type { Metadata } from "next";
import Link from "next/link";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "FAQ | Corporate Catering Stellenbosch",
  description:
    "Frequently asked questions about Rocco & Riley corporate catering. Delivery areas, minimum orders, dietary requirements, recurring accounts and more.",
};

const faqs: FAQItem[] = [
  {
    q: "Where do you deliver?",
    a: "We deliver to Stellenbosch, Techno Park, Somerset West and Strand. We also cover nearby local business parks and schools by prior arrangement. We do not deliver outside of our local area unless separately confirmed.",
  },
  {
    q: "How much notice do you need?",
    a: "Ideally 48 hours or more for most orders. For larger catering — training days, full-day events, bigger corporate groups — more lead time is better. That said, if you need something at shorter notice, ask us. If we can make it happen, we will. The answer won't always be yes, but we'll tell you quickly.", // TODO: confirm lead time policy with kitchen
  },
  {
    q: "What is the minimum order?",
    a: "Minimum order quantities vary by pack and product type. Breakfast packs generally start at 6–8 people. Lunch packs generally start at 8–10 people. Contact us and we'll confirm the minimum for what you need.", // TODO: set confirmed minimums
  },
  {
    q: "Do you cater for vegetarians?",
    a: "Yes. Several of our standard builds are vegetarian — including The Clean, the Avo & Cream Cheese Bagel, the Egg & Cheese Breakfast Pack and more. Tell us how many vegetarians are in the group and we'll make sure the order is right.",
  },
  {
    q: "Can meals be individually packed?",
    a: "Yes, and this is our default format for most corporate catering. Individual packs are labelled by meal type or by person name if you supply a list. We can also do shared platters for more casual setups — or a mix of both.",
  },
  {
    q: "Can you label meals by person name?",
    a: "Yes. If you send us a list of names against meal types or builds, we'll label individual packs accordingly. This is especially useful for boardroom catering, training days and group lunches where people need to know which one is theirs.",
  },
  {
    q: "Do you do recurring lunches?",
    a: "Yes — recurring lunch plans are one of our core offerings. We can set up weekly, twice-weekly or monthly deliveries with a rotating or fixed menu, saved dietary preferences and monthly invoicing. See our Office Lunches page for details.",
  },
  {
    q: "Do you offer corporate accounts?",
    a: "Yes. Corporate accounts are available for businesses that order regularly. A corporate account gives you a monthly invoice, a dedicated contact person, saved dietary requirements and recurring order templates. See our Corporate Accounts page for details.",
  },
  {
    q: "Do you deliver to Somerset West and Strand?",
    a: "Yes. Somerset West and Strand are part of our standard delivery area. Confirmation of delivery fee applies — ask us when you send your brief.", // TODO: confirm delivery fee for Somerset West and Strand
  },
  {
    q: "Can you cater school events?",
    a: "Yes. We cater for school staffrooms, parent events, sport days and campus activations. We work within the practical constraints of school environments and we don't overpromise. See our Schools & Campuses page for more.",
  },
  {
    q: "Do you offer coffee with catering?",
    a: "Yes. We offer specialty coffee — flat whites, cappuccinos, americanos, lattes, cortados, chai lattes, matcha, red cappuccinos and more. Coffee can be added to any catering order or ordered as a standalone coffee run.",
  },
  {
    q: "Can we customise the menu?",
    a: "Yes. Our catering packs are a starting point, not a fixed menu. If you have specific requirements, preferences or dietary needs, tell us and we'll build a menu around them. Custom menus are available for training days, full-day events and recurring accounts.",
  },
  {
    q: "Can you handle last-minute orders?",
    a: "Ask us. We'll give you an honest answer quickly. We can't always say yes, but we'll never ghost you. The closer it is to the date, the less flexibility we have — so earlier is always better.",
  },
  {
    q: "Are prices fixed?",
    a: "Pricing shown on the site is indicative ('From R XX pp') and will be confirmed in your quote. Prices depend on menu choices, headcount, packaging type and delivery area. We'll give you a clear quote before you commit to anything.", // TODO: add actual pricing
  },
  {
    q: "Do you do weddings or private events?",
    a: "Rocco & Riley is primarily built for corporate, school and campus catering in our local delivery area. For private events, send the brief and we'll confirm whether it fits our kitchen and delivery schedule. We'd rather say yes with confidence than yes with regret.",
  },
  {
    q: "Do you handle dairy-free and gluten-free requirements?",
    a: "We have options that are dairy-free and options that can be adapted to avoid gluten. We label dietary items clearly on the packaging. If you have specific allergen requirements, tell us in advance and we'll confirm what we can guarantee.", // TODO: confirm allergen control procedures with kitchen
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark py-16">
        <div className="container-site">
          <BrandStamp text="FAQ" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-5xl text-icy-cream mt-6 mb-4 max-w-xl">
            The questions we get asked most often.
          </h1>
          <p className="text-base md:text-lg text-icy-cream/75 max-w-lg">
            Straight answers, no marketing waffle. If your question isn't here, the contact
            page is one click away.
          </p>
        </div>
      </section>

      {/* FAQ content */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Still have a question */}
      <section className="bg-olive/10 py-12">
        <div className="container-site max-w-xl mx-auto text-center">
          <h2 className="stamp-heading text-2xl md:text-3xl text-kale-dark mb-3">
            Still have a question?
          </h2>
          <p className="text-sm text-kale-black/65 mb-6">
            Send us a message and someone who actually knows the answer will get back to you.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </section>

      <CTASection
        heading="Ready to get the food sorted?"
        subheading="Send your brief and we'll handle it from here."
        primaryLabel="Request Catering"
        primaryHref="/contact"
        secondaryLabel="See Catering Packs"
        secondaryHref="/menu"
        dark
      />
    </>
  );
}
