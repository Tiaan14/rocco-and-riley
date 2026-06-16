import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import BrandStamp from "@/components/BrandStamp";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request Catering | Contact",
  description:
    "Request a catering quote from Rocco & Riley. Corporate catering, office lunches, school events and coffee runs across Stellenbosch, Somerset West and Strand.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kale-dark py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <BrandStamp text="Request Catering" variant="cream" rotate={-1} />
              <h1 className="stamp-heading text-4xl md:text-5xl text-icy-cream mt-6 mb-4">
                Tell us who you're feeding.
              </h1>
              <p className="text-base md:text-lg text-icy-cream/80 mb-8 leading-relaxed">
                Fill in the brief below and the hanger management team will review it and come
                back with the cleanest way to feed your people.
              </p>

              {/* Direct contact */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-olive mt-1">✉</span>
                  <div>
                    <p className="text-xs text-icy-cream/50 uppercase tracking-widest mb-0.5">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-icy-cream hover:text-olive transition-colors font-medium"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-olive mt-1">📞</span>
                  <div>
                    <p className="text-xs text-icy-cream/50 uppercase tracking-widest mb-0.5">Phone / WhatsApp</p>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                      className="text-icy-cream hover:text-olive transition-colors font-medium"
                    >
                      {siteConfig.contact.phone}
                    </a>
                    {/* TODO: replace with actual phone number */}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-olive mt-1">📍</span>
                  <div>
                    <p className="text-xs text-icy-cream/50 uppercase tracking-widest mb-0.5">Delivery Area</p>
                    <p className="text-icy-cream/80 text-sm">
                      Stellenbosch · Techno Park · Somerset West · Strand
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Note card */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="stamp-heading text-xl text-icy-cream mb-4">What happens next?</h3>
              <ol className="space-y-3">
                {[
                  "We receive your brief and review it.",
                  "We come back with a confirmed menu and quote — usually within one business day.",
                  "You approve and we lock in the order.",
                  "Food arrives labelled, packed and ready to serve.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-icy-cream/75">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-olive text-white text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-pad bg-icy-cream">
        <div className="container-site max-w-3xl">
          <div className="mb-8">
            <h2 className="stamp-heading text-2xl md:text-3xl text-kale-dark mb-2">
              Your catering brief
            </h2>
            <p className="text-sm text-kale-black/55">
              The more detail you give us, the more accurate and useful our first response will be.
              Required fields marked *.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>

      {/* Service area reminder */}
      <section className="bg-kale-dark/5 py-10">
        <div className="container-site max-w-xl mx-auto text-center">
          <p className="text-xs uppercase tracking-widest font-semibold text-olive mb-3">
            Delivery area
          </p>
          <p className="text-base text-kale-black/70">
            We serve{" "}
            <strong className="text-kale-dark">Stellenbosch, Techno Park, Somerset West and Strand</strong>.
            {" "}If you're not sure whether we cover your area, include it in the brief and we'll confirm.
          </p>
        </div>
      </section>
    </>
  );
}
