import { formatRM } from "@/lib/format";
import type { AddOn } from "@/types/content";

/** Priced extras guests can add when they book. */
export function AddOnsPanel({ addOns }: { addOns: AddOn[] }) {
  if (addOns.length === 0) return null;

  return (
    <section
      aria-labelledby="add-ons-title"
      className="grid reveal gap-8 rounded-2xl bg-cream-50/80 p-6 ring-1 ring-(--border) sm:p-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-4">
        <p className="eyebrow text-ember-700">Add-ons</p>
        <h3 id="add-ons-title" className="mt-3 text-h3">
          Make a night <em className="font-light">of it.</em>
        </h3>
        <p className="mt-3 text-charcoal-600">
          Extras you can add to your stay. Just mention them when you book.
        </p>
      </div>

      <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
        {addOns.map((addOn) => (
          <li key={addOn.id} className="border-t border-(--border) py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-medium">{addOn.name}</span>
              <span className="whitespace-nowrap">
                <span className="font-serif text-lg">{formatRM(addOn.price)}</span>
                {addOn.unit && <span className="text-sm text-charcoal-500"> {addOn.unit}</span>}
              </span>
            </div>
            {addOn.note && <p className="mt-1 text-sm text-charcoal-600">{addOn.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
