/**
 * Whether to render [CONTENT NEEDED] markers for missing business information.
 * Set NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS=false to hide them (and any
 * section that has no real content) for a clean public launch.
 */
export const showContentPlaceholders =
  process.env.NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS !== "false";
