import Link from "next/link";
import type { CateringPackage } from "@/lib/packages-data";

interface Props {
  pkg: CateringPackage;
  compact?: boolean;
}

export default function PackageCard({ pkg, compact = false }: Props) {
  return (
    <div className="card flex flex-col h-full group hover:shadow-md transition-shadow">
      {/* Image placeholder */}
      <div className="relative aspect-[4/3] bg-sage/20 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-kale-dark/10 to-olive/20" />
        <span className="text-4xl opacity-30 select-none">🍱</span>
        {/* TODO: replace with actual food photography */}
        {/* <Image src={pkg.image} alt={pkg.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" /> */}
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-icy-cream/90 text-kale-dark text-xs font-semibold px-3 py-1 rounded-full border border-stone-200">
            {pkg.minPeople}–{pkg.maxPeople} people
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="stamp-heading text-lg text-kale-dark mb-1">{pkg.name}</h3>
        <p className="text-xs text-sage mb-2 font-medium">{pkg.bestFor}</p>
        <p className="text-sm text-kale-black/70 leading-relaxed mb-4 flex-1">
          {pkg.description}
        </p>

        {!compact && pkg.includes.length > 0 && (
          <ul className="mb-4 space-y-1">
            {pkg.includes.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-kale-black/60">
                <span className="text-olive mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
          <span className="text-sm font-semibold text-kale-dark">{pkg.price}</span>
          <Link href="/contact" className="btn-primary text-xs px-4 py-2">
            Request This Pack
          </Link>
        </div>
      </div>
    </div>
  );
}
