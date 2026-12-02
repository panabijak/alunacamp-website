import { formatRM } from "@/lib/format";
import type { AddOn } from "@/types/content";

/** Priced extras as one column of ruled rows: name left, price right. */
export function AddOnsList({ addOns }: { addOns: AddOn[] }) {
  if (addOns.length === 0) return null;

  return (
    <ul className="border-t border-charcoal-900/15">
      {addOns.map((addOn) => (
        <li key={addOn.id} className="border-b border-charcoal-900/15 py-4">
          <div className="flex min-h-6 items-baseline justify-between gap-4">
            <span className="font-serif text-h4">{addOn.name}</span>
            <span className="whitespace-nowrap">
              <data value={addOn.price} className="tabular-nums">
                {formatRM(addOn.price)}
              </data>
              {addOn.unit && <span className="text-charcoal-600"> {addOn.unit}</span>}
            </span>
          </div>
          {addOn.note && <p className="mt-1 text-charcoal-600">{addOn.note}</p>}
        </li>
      ))}
    </ul>
  );
}
