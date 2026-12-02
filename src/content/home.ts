/**
 * Homepage copy that isn't managed in the CMS yet. Every claim here is
 * supported by Aluna's own photography or social content; anything that
 * still needs confirming is flagged with `contentNeeded`.
 */
export type ValueProp = {
  title: string;
  body: string;
  link?: { label: string; href: string };
  contentNeeded?: string;
};

export const valueProps: ValueProp[] = [
  {
    title: "Nature at your pitch",
    body: "Camp beneath coconut palms, with open lawns around you and forested hills on the horizon.",
  },
  {
    title: "Room to slow down",
    body: "Shaded walkways, wide grass and big skies. Space for the whole family to unwind at their own pace.",
  },
  {
    title: "Friendly for first-timers",
    body: "New to camping? Our first-time checklist helps you pack with confidence, even if you've never pitched a tent.",
    link: { label: "See the checklist", href: "#first-time" },
  },
  {
    title: "A countryside escape",
    body: "Set in Lenggeng, Negeri Sembilan, for a weekend that feels far from the city.",
    contentNeeded: "Confirmed driving time from Kuala Lumpur",
  },
];
