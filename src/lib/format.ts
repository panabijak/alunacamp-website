import type { Locale } from "@/i18n/config";

/** Format a ringgit amount the Malaysian way: 69 → "RM69", 12.5 → "RM12.50". */
export function formatRM(amount: number) {
  return `RM${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

/** The part of the day in Malay, which follows the hour: pagi, tengah hari, petang, malam. */
function malayDayPart(hour: number) {
  if (hour < 12) return "pagi";
  if (hour < 14) return "tengah hari";
  if (hour < 19) return "petang";
  return "malam";
}

/** Write a 24-hour time as the page does: "15:00" → "3:00 pm" / "3.00 petang". */
export function formatTime(time: string, locale: Locale) {
  const [hour, minutes] = time.split(":");
  const h = Number(hour);
  const h12 = h % 12 || 12;
  return locale === "ms"
    ? `${h12}.${minutes} ${malayDayPart(h)}`
    : `${h12}:${minutes} ${h < 12 ? "am" : "pm"}`;
}

/** Show an international number: "601133458593" → "+60 11-3345 8593". */
export function formatPhone(digits: string) {
  const mobile = /^60(1\d)(\d{3,4})(\d{4})$/.exec(digits);
  return mobile ? `+60 ${mobile[1]}-${mobile[2]} ${mobile[3]}` : `+${digits}`;
}
