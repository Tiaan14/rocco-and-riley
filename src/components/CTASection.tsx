import Link from "next/link";

interface Props {
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  dark?: boolean;
}

export default function CTASection({
  heading = "Need to feed a team this week?",
  subheading = "Send us your brief. We'll confirm timing, dietary needs and the cleanest way to feed your people.",
  primaryLabel = "Request Catering",
  primaryHref = "/contact",
  secondaryLabel = "View Catering Packs",
  secondaryHref = "/menu",
  dark = false,
}: Props) {
  return (
    <section
      className={`section-pad ${dark ? "bg-kale-dark text-icy-cream" : "bg-olive/10 text-kale-dark"}`}
    >
      <div className="container-site text-center">
        <h2 className={`stamp-heading text-3xl md:text-5xl mb-4 ${dark ? "text-icy-cream" : "text-kale-dark"}`}>
          {heading}
        </h2>
        <p
          className={`text-base md:text-lg max-w-xl mx-auto mb-8 ${
            dark ? "text-icy-cream/75" : "text-kale-black/70"
          }`}
        >
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={primaryHref}
            className={dark ? "btn-olive" : "btn-primary"}
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className={dark ? "btn-secondary border-icy-cream text-icy-cream hover:bg-icy-cream hover:text-kale-dark" : "btn-secondary"}
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
