interface Props {
  text: string;
  variant?: "olive" | "kale" | "cream" | "pink";
  rotate?: number;
}

export default function BrandStamp({ text, variant = "olive", rotate = -2 }: Props) {
  const colours = {
    olive: "border-olive text-olive",
    kale: "border-kale-dark text-kale-dark",
    cream: "border-icy-cream text-icy-cream",
    pink: "border-milkshake-pink text-milkshake-pink",
  };

  return (
    <div
      className={`inline-block border-4 rounded-xl px-4 py-2 font-display font-black uppercase tracking-widest text-xs ${colours[variant]}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {text}
    </div>
  );
}
