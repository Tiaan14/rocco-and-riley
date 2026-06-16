interface Props {
  name: string;
  description?: string;
  size?: "sm" | "md";
}

export default function ServiceAreaBadge({ name, description, size = "md" }: Props) {
  return (
    <div
      className={`inline-flex flex-col items-center text-center bg-white border-2 border-olive/30 rounded-2xl shadow-sm ${
        size === "sm" ? "px-4 py-3" : "px-6 py-4"
      }`}
    >
      <span className="text-olive text-lg mb-1">📍</span>
      <span
        className={`stamp-heading text-kale-dark ${
          size === "sm" ? "text-sm" : "text-base"
        }`}
      >
        {name}
      </span>
      {description && (
        <span className="text-xs text-kale-black/50 mt-0.5 max-w-[120px] leading-tight">
          {description}
        </span>
      )}
    </div>
  );
}
