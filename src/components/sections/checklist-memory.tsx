"use client";

import { useEffect } from "react";

const STORAGE_KEY = "aluna:first-time-checklist";

function boxesIn(scopeId: string) {
  const root = document.getElementById(scopeId);
  return root ? Array.from(root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')) : [];
}

/**
 * Keeps the checklist's ticks in this browser (localStorage), so a visitor can
 * pack over a few days. The checkboxes stay plain HTML and work without it;
 * storage that is blocked or full is simply skipped. Renders the button that
 * clears every tick.
 */
export function ChecklistMemory({ scopeId, label }: { scopeId: string; label: string }) {
  useEffect(() => {
    const root = document.getElementById(scopeId);
    if (!root) return;

    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        for (const box of boxesIn(scopeId)) if (saved.includes(box.id)) box.checked = true;
      }
    } catch {
      // Storage unavailable or unreadable: start with an empty list.
    }

    const save = () => {
      const ticked = boxesIn(scopeId)
        .filter((box) => box.checked)
        .map((box) => box.id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ticked));
      } catch {
        // Storage unavailable: ticks last until the page is closed.
      }
    };

    root.addEventListener("change", save);
    return () => root.removeEventListener("change", save);
  }, [scopeId]);

  const clear = () => {
    for (const box of boxesIn(scopeId)) box.checked = false;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing stored to clear.
    }
  };

  return (
    <button
      type="button"
      onClick={clear}
      className="pill min-h-11 px-5! text-[0.9375rem] font-medium text-butter-100 transition-colors hover:bg-butter-100/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-butter-100"
    >
      {label}
    </button>
  );
}
