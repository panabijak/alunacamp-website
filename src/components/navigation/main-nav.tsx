import Link from "next/link";
import type { NavItem } from "@/config/navigation";

/** Desktop navigation (lg and up): bare words that draw a 1px line on hover. */
export function MainNav({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="link-quiet py-2 text-[0.9375rem] text-charcoal-700 transition-colors hover:text-charcoal-900"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
