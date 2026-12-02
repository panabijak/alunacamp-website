import { formatRM } from "@/lib/format";
import type { AddOn } from "@/types/content";

/** Priced extras as ruled rows in two even columns: name left, price right. */
export function AddOnsList({ addOns }: { addOns: AddOn[] }) {
  if (addOns.length === 0) return null;

  return (
    <ul className="grid gap-x-6 sm:grid-cols-2 sm:[&>li:nth-child(-n+2)]:border-t">
      {addOns.map((addOn) => (
        <li
          key={addOn.id}
          className="border-b border-(--border) py-3 first:border-t sm:first:border-t"
        >
          <div className="flex min-h-6 items-baseline justify-between gap-4">
            <span className="font-medium">{addOn.name}</span>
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
