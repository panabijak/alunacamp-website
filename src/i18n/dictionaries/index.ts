import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "./en";
import { ms } from "./ms";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { ms, en };

/** Interface text for a language. Both files are small, so they load together. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
