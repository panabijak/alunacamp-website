import Link from "next/link";
import type { NavItem } from "@/config/navigation";

/** Desktop navigation (lg and up): tracked capitals in the header's colour that draw a 1px line on hover. */
export function MainNav({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-9">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="link-quiet py-2 text-[0.75rem] font-medium tracking-[0.16em] uppercase opacity-85 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
