/**
 * Primary navigation.
 *
 * Phase 1: links point to sections on the homepage. When the secondary pages
 * are built (Phase 6), switch each `href` to its route (e.g. "/stay") and add
 * "FAQ" once real questions and answers exist in Sanity.
 */
export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Stay", href: "/#stay" },
  { label: "Things to do", href: "/#experience" },
  { label: "Photos", href: "/#gallery" },
  { label: "First trip", href: "/#first-time" },
  { label: "Visit", href: "/#visit" },
];
