"use client";

import Link from "next/link";
import { Fragment } from "react";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeMeta,
  locales,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Remember the visitor's choice so the next visit opens in that language. */
function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * The quiet "BM | EN" selector. The current language is marked and
 * underlined; the other one is a link to the same page in that language. A
 * client-side navigation (no full reload) that keeps the scroll position, and
 * the choice is kept in a cookie (read by src/proxy.ts). Prefetch is off so
 * the router never caches a page under the old choice. Colour comes from the
 * surrounding text.
 */
export function LanguageSwitcher({
  locale,
  hrefs,
  label,
  className,
}: {
  locale: Locale;
  /** The current page in each language. */
  hrefs: Record<Locale, string>;
  /** Accessible name of the group: "Bahasa" / "Language". */
  label: string;
  className?: string;
}) {
  return (
    <nav
      aria-label={label}
      className={cn("flex items-center text-[0.875rem] font-medium tracking-[0.06em]", className)}
    >
      {locales.map((item, i) => {
        const meta = localeMeta[item];
        const text = (
          <>
            {meta.short}
            <span className="sr-only"> ({meta.name})</span>
          </>
        );
        return (
          <Fragment key={item}>
            {i > 0 && (
              <span aria-hidden="true" className="px-0.5 opacity-40">
                |
              </span>
            )}
            {item === locale ? (
              <span
                aria-current="true"
                lang={meta.htmlLang}
                className="inline-flex min-h-11 items-center px-2 underline decoration-1 underline-offset-[6px]"
              >
                {text}
              </span>
            ) : (
              <Link
                href={hrefs[item]}
                hrefLang={meta.htmlLang}
                lang={meta.htmlLang}
                prefetch={false}
                scroll={false}
                onClick={() => remember(item)}
                className="inline-flex min-h-11 items-center px-2 opacity-65 transition-opacity duration-150 hover:underline hover:decoration-1 hover:underline-offset-[6px] hover:opacity-100 focus-visible:opacity-100"
              >
                {text}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
