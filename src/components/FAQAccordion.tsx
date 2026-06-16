"use client";
import { useState } from "react";

export interface FAQItem {
  q: string;
  a: string;
}

interface Props {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-stone-200">
      {items.map((item, i) => (
        <div key={i} className="py-4">
          <button
            className="w-full flex justify-between items-start text-left gap-4 focus:outline-none group"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-display font-bold text-base md:text-lg text-kale-dark group-hover:text-olive transition-colors">
              {item.q}
            </span>
            <span
              className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border-2 border-olive text-olive font-bold text-sm transition-transform duration-200 ${
                open === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          {open === i && (
            <p className="mt-3 text-sm md:text-base text-kale-black/70 leading-relaxed max-w-2xl">
              {item.a}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
