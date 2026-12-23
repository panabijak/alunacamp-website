import Link from "next/link";
import type { NavItem } from "@/config/navigation";

/** Desktop navigation (lg and up): small words in the header's colour that draw a 1px line on hover. */
export function MainNav({
  items,
  label = "Main",
  className,
}: {
  items: NavItem[];
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-5 whitespace-nowrap xl:gap-8">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="link-quiet py-2 text-[0.875rem] opacity-90 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
