import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionIntro from "@/components/SectionIntro";
import BrandStamp from "@/components/BrandStamp";

export const metadata: Metadata = {
  title: "School & Campus Catering Stellenbosch",
  description:
    "Catering for schools, campuses and educational institutions in Stellenbosch and the Helderberg. Staff meals, parent events, sport days and campus activations.",
};

const services = [
  {
    icon: "🍽️",
    title: "School Staffrooms",
    desc: "Regular staff lunches and breakfasts for teaching and admin staff. Practical, well-packaged and manageable for a busy staffroom.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Parent & Community Events",
    desc: "School events, parent evenings and community gatherings. We provide the food and packaging — you focus on the event.",
  },
  {
    icon: "🏃",
    title: "Sport Days",
    desc: "Individually packed meals and refreshments for sport days. Easy to distribute, appropriate for all ages.",
  },
  {
    icon: "🎓",
    title: "Campus Activations",
    desc: "Pop-up food for campus events, open days and student-facing activations.",
  },
  {
    icon: "☕",
    title: "Coffee Kiosk / Container Model",
    desc: "A permanent or semi-permanent coffee and food offering for campuses with the right setup. Ask us about this format.", // TODO: confirm coffee kiosk availability
  },
  {
    icon: "🧊",
    title: "Grab-and-Go Campus Meals",
    desc: "Individually wrapped fresh meals for students or staff to grab on the go. Stocked on a set schedule.",
  },
];

export default function SchoolsCampusesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark section-pad relative overflow-hidden">
        <div className="absolute inset-0 bg-gingham opacity-40" />
        <div className="container-site relative z-10">
          <BrandStamp text="Schools & Campuses" variant="cream" rotate={-1} />
          <h1 className="stamp-heading text-4xl md:text-6xl text-icy-cream mt-6 mb-4 max-w-2xl">
            Catering for schools and campuses that need practical food, not promises.
          </h1>
          <p className="text-base md:text-xl text-icy-cream/80 max-w-xl mb-8">
            Rocco & Riley provides fresh, reliable catering for school staffrooms, parent events,
            sport days and campus activations across Stellenbosch and the Helderberg.
          </p>
          <Link href="/contact" className="btn-olive">Request School Catering</Link>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site">
          <SectionIntro
            eyebrow="What we offer schools"
            heading="Built for the realities of school catering."
            body="Schools and campuses have specific operational requirements. We work within them — we don't pretend they don't exist."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <div key={s.title} className="card p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-3 block">{s.icon}</span>
                <h3 className="font-display font-bold text-kale-dark text-base mb-2">{s.title}</h3>
                <p className="text-sm text-kale-black/65 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work with schools */}
      <section className="section-pad bg-sage/20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-olive mb-3">How we work</p>
              <h2 className="stamp-heading text-3xl md:text-4xl text-kale-dark mb-6">
                Operationally mature catering for educational environments.
              </h2>
              <ul className="space-y-4">
                {[
                  { t: "Controlled menu planning", b: "We build the menu around what works logistically for your school setup, not just what looks good on a website." },
                  { t: "Fresh food on a sensible schedule", b: "Same-day fresh production. Delivered in a format that's practical for your kitchen or staffroom." },
                  { t: "No conflict with existing arrangements", b: "We work alongside existing tuckshop or canteen arrangements where relevant, not against them." },
                  { t: "Clear dietary management", b: "School environments often have strict allergen requirements. We label everything clearly and flag anything that needs confirmation." },
                ].map((item) => (
                  <li key={item.t} className="flex gap-3">
                    <span className="text-olive font-bold flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <p className="font-semibold text-kale-dark text-sm">{item.t}</p>
                      <p className="text-sm text-kale-black/60 mt-0.5">{item.b}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-stone-100">
              <h3 className="stamp-heading text-xl text-kale-dark mb-4">What to send us</h3>
              <p className="text-sm text-kale-black/65 mb-4">
                To give you an accurate quote, we need:
              </p>
              <ul className="space-y-2">
                {[
                  "School / campus name and area",
                  "Number of people to cater for",
                  "Occasion type (staff lunch, event, sport day, etc.)",
                  "Date and time",
                  "Any dietary requirements",
                  "Budget guidance (if available)",
                  "Whether this is a once-off or recurring need",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-kale-black/70">
                    <span className="text-olive mt-0.5 flex-shrink-0">→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary mt-6 w-full text-center">
                Send School Catering Brief
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-icy-cream py-8">
        <div className="container-site max-w-2xl mx-auto text-center">
          <p className="text-sm text-kale-black/50 leading-relaxed">
            Rocco & Riley's school and campus catering is designed for staffrooms, events and
            institutional requirements in the Stellenbosch and Helderberg area. We do not operate
            as a full-time tuckshop replacement. Contact us to discuss what we can and can't do
            for your specific setup.
          </p>
        </div>
      </section>

      <CTASection
        heading="Need catering for a school or campus?"
        subheading="Send us the brief — occasion, headcount, date and any dietary needs. We'll confirm what's possible."
        primaryLabel="Request School Catering"
        primaryHref="/contact"
        secondaryLabel="See the Full Menu"
        secondaryHref="/menu"
        dark
      />
    </>
  );
}
