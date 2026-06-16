import type { MenuItem, DietaryTag } from "@/lib/menu-data";

const tagConfig: Record<DietaryTag, { label: string; color: string }> = {
  vegetarian: { label: "Vegetarian", color: "bg-olive/15 text-kale-dark" },
  vegan: { label: "Vegan", color: "bg-olive/20 text-kale-dark" },
  "contains-dairy": { label: "Contains Dairy", color: "bg-crumbs/20 text-kale-black" },
  "contains-gluten": { label: "Contains Gluten", color: "bg-crumbs/20 text-kale-black" },
  "high-protein": { label: "High Protein", color: "bg-milkshake-pink/30 text-kale-black" },
  breakfast: { label: "Breakfast", color: "bg-sage/20 text-kale-dark" },
  hot: { label: "Hot", color: "bg-milkshake-pink/20 text-kale-black" },
  cold: { label: "Cold", color: "bg-sky-100 text-sky-800" },
  "individually-packed": { label: "Individually Packed", color: "bg-olive/15 text-kale-dark" },
  "dairy-free": { label: "Dairy Free", color: "bg-sky-50 text-sky-700" },
};

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const visibleTags = item.tags
    .filter((t) => !["contains-gluten", "individually-packed"].includes(t))
    .slice(0, 3);

  return (
    <div className="card p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Image placeholder */}
      <div className="aspect-[3/2] bg-sage/10 rounded-xl flex items-center justify-center overflow-hidden">
        <span className="text-3xl opacity-25">🥗</span>
        {/* TODO: replace with <Image src={item.image} alt={item.name} fill className="object-cover" /> */}
      </div>
      <div>
        <h4 className="font-display font-bold text-base text-kale-dark">{item.name}</h4>
        <p className="text-xs text-kale-black/60 mt-1 leading-relaxed">{item.description}</p>
      </div>
      <div className="flex flex-wrap gap-1 mt-auto">
        {visibleTags.map((tag) => {
          const cfg = tagConfig[tag];
          return (
            <span key={tag} className={`dietary-tag ${cfg.color}`}>
              {cfg.label}
            </span>
          );
        })}
      </div>
      <p className="text-sm font-semibold text-kale-dark">{item.price}</p>
    </div>
  );
}
