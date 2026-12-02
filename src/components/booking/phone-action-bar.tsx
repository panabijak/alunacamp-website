"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Phone-only booking bar. It stays down while the hero's button is on screen
 * and while any other copy of the main action is visible (marked with
 * `data-main-action`), so one screen never shows the action twice.
 */
export function PhoneActionBar({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-main-action]"));
    const hero = document.querySelector("[data-hero-action]");
    if (!hero) return;
    const visible = new Set<Element>();
    let heroPassed = false;

    const update = () => setShow(heroPassed && visible.size === 0);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) {
          // Passed once the button has scrolled up and out of view.
          heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        } else if (entry.isIntersecting) {
          visible.add(entry.target);
        } else {
          visible.delete(entry.target);
        }
      }
      update();
    });

    observer.observe(hero);
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-(--border) bg-cream-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-[240ms] ease-out-soft sm:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
      inert={!show}
    >
      {children}
    </div>
  );
}
