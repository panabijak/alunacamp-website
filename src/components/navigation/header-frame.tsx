"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Header shell. The "overlay" variant is fixed and starts transparent over the
 * hero photo, turning solid once the page scrolls. The "solid" variant is
 * sticky and solid from the start. The only client-side JS in the header
 * besides the mobile menu.
 */
export function HeaderFrame({
  variant,
  children,
}: {
  variant: "overlay" | "solid";
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (variant !== "overlay") return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [variant]);

  const solid = variant === "solid" || scrolled;

  return (
    <header
      data-solid={solid}
      className={cn(
        "group/header inset-x-0 top-0 z-40 h-(--header-height) transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-out-soft",
        variant === "overlay" ? "fixed" : "sticky",
        solid
          ? "bg-cream-50/90 text-charcoal-900 shadow-[0_1px_0_var(--border)] backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal-900/45 to-transparent text-cream-50",
      )}
    >
      {children}
    </header>
  );
}
