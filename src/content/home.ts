import { siteConfig } from "@/config/site";

/**
 * Homepage copy that isn't managed in the CMS yet. Every claim here is
 * supported by Aluna's own photography, social content or details confirmed
 * by the owner; anything still unconfirmed is flagged with `contentNeeded`.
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
    title: "Fun for the whole family",
    body: "Campfires, movie nights, ping pong, frisbee on the lawn and bubbles for the little ones.",
    link: { label: "See what to do", href: "#experience" },
  },
  {
    title: "Friendly for first-timers",
    body: "New to camping? Your tent, air mattress and air pillow are provided, and our first-time checklist helps you pack the rest.",
    link: { label: "See the checklist", href: "#first-time" },
  },
  {
    title: "Close to KL, far from the city",
    body: `Lenggeng, Negeri Sembilan is ${siteConfig.travel.fromKualaLumpur} by car from Kuala Lumpur, depending on traffic.`,
  },
];
