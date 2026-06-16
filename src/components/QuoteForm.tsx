"use client";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const serviceAreas = siteConfig.serviceAreas.map((a) => a.name);

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to actual form submission — Formspree, Netlify Forms, or custom API route
    // Example: await fetch("/api/quote", { method: "POST", body: new FormData(e.currentTarget) });
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-kale-dark text-icy-cream rounded-2xl p-8 text-center">
        <p className="text-4xl mb-4">✓</p>
        <h3 className="stamp-heading text-2xl mb-3">Brief received.</h3>
        <p className="text-icy-cream/80 text-base leading-relaxed">
          The hanger management team will review it and come back with the cleanest way to feed
          your people.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Name *" name="name" type="text" required placeholder="Jane Smith" />
        <Field
          label="Company / School / Organisation *"
          name="company"
          type="text"
          required
          placeholder="Acme Corp"
        />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email *" name="email" type="email" required placeholder="jane@acme.co.za" />
        <Field label="Phone" name="phone" type="tel" placeholder="+27 82 000 0000" />
      </div>

      {/* Delivery area */}
      <SelectField
        label="Delivery Area *"
        name="area"
        required
        options={[...serviceAreas, "Other / not sure"]}
      />

      {/* Event type + Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Event / Occasion Type" name="event_type" type="text" placeholder="Board lunch, training day, school staffroom…" />
        <Field label="Date(s)" name="date" type="text" placeholder="e.g. 15 July 2025 or recurring" />
      </div>

      {/* Delivery time + Headcount */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Delivery Time" name="delivery_time" type="text" placeholder="e.g. 12:00 or 08:30" />
        <Field label="Number of People *" name="headcount" type="number" required placeholder="e.g. 25" />
      </div>

      {/* Meal type */}
      <CheckboxGroup
        label="Meal Type (select all that apply)"
        name="meal_type"
        options={[
          "Breakfast",
          "Lunch",
          "Coffee & drinks",
          "Smoothies",
          "Shared platters",
          "Recurring office lunch",
          "School / campus catering",
        ]}
      />

      {/* Format */}
      <SelectField
        label="Preferred Format"
        name="format"
        options={["Individually packed", "Shared platters", "Mix of both", "Not sure yet"]}
      />

      {/* Dietary */}
      <Field
        label="Dietary Requirements"
        name="dietary"
        type="text"
        placeholder="e.g. 3 vegetarian, 1 dairy-free, 2 halaal"
      />

      {/* Budget + Recurring */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Budget per Person (if known)" name="budget" type="text" placeholder="e.g. R120 pp" />
        <SelectField
          label="Is this a recurring order?"
          name="recurring"
          options={["No, one-off", "Yes — weekly", "Yes — monthly", "Possibly, let's chat"]}
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-semibold text-kale-dark mb-1">
          Your Brief / Any Other Details
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive focus:border-transparent resize-none"
          placeholder="Tell us anything else that helps us get this right first time."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full sm:w-auto px-10 py-4 text-base disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send Catering Brief"}
      </button>
    </form>
  );
}

// ── Sub-components ────────────────────────────────────────────

function Field({
  label, name, type, required, placeholder,
}: {
  label: string; name: string; type: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-kale-dark mb-1">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive focus:border-transparent"
      />
    </div>
  );
}

function SelectField({
  label, name, options, required,
}: {
  label: string; name: string; options: string[]; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-kale-dark mb-1">{label}</label>
      <select
        name={name}
        required={required}
        className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive focus:border-transparent bg-white"
      >
        <option value="">Select…</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

function CheckboxGroup({
  label, name, options,
}: {
  label: string; name: string; options: string[];
}) {
  return (
    <fieldset>
      <legend className="block text-sm font-semibold text-kale-dark mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name={name}
              value={opt}
              className="rounded border-stone-300 text-olive focus:ring-olive"
            />
            <span className="text-sm text-kale-black/80">{opt}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
