interface Props {
  eyebrow?: string;
  heading: string;
  body?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionIntro({ eyebrow, heading, body, align = "center", light = false }: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass} mb-10 md:mb-14`}>
      {eyebrow && (
        <p className={`text-xs uppercase tracking-widest font-semibold mb-3 ${light ? "text-sage" : "text-olive"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`stamp-heading text-3xl md:text-5xl mb-4 ${light ? "text-icy-cream" : "text-kale-dark"}`}>
        {heading}
      </h2>
      {body && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? "text-icy-cream/75" : "text-kale-black/65"}`}>
          {body}
        </p>
      )}
    </div>
  );
}
