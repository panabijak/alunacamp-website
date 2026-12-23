"use client";

import Link from "next/link";
import { useRef } from "react";
import type { NavItem } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

type MobileMenuProps = {
  locale: Locale;
  items: NavItem[];
  homeHref: string;
  bookingHref: string;
  bookLabel: string;
  directionsHref: string;
  whatsappHref: string | null;
  locationLabel: string;
  labels: {
    open: string;
    close: string;
    dialog: string;
    nav: string;
    whatsapp: string;
    directions: string;
  };
  /** The BM | EN selector, shown at the foot of the menu. */
  languageSwitcher?: React.ReactNode;
};

/**
 * Full-screen mobile navigation built on the native <dialog> element, which
 * provides focus trapping, Escape-to-close and focus restoration for free.
 * Rows tighten on short screens so the whole menu fits without scrolling.
 */
export function MobileMenu({
  locale,
  items,
  homeHref,
  bookingHref,
  bookLabel,
  directionsHref,
  whatsappHref,
  locationLabel,
  labels,
  languageSwitcher,
}: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={labels.open}
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-current/10 lg:hidden"
      >
        <MenuIcon className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.dialog}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-cream-50 p-0 text-charcoal-900 backdrop:bg-charcoal-900/40 open:animate-fade-quick"
        onClick={(e) => {
          // Close when a link inside the menu is followed.
          if ((e.target as HTMLElement).closest("a")) close();
        }}
      >
        <div className="container-page flex h-full flex-col">
          <div className="flex h-(--header-height) shrink-0 items-center justify-between border-b border-(--border)">
            <Link href={homeHref}>
              <Wordmark className="sm:h-11" />
            </Link>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label={labels.close}
              className="-mr-1 inline-flex size-11 items-center justify-center rounded-full border border-charcoal-900/20 transition-colors hover:bg-charcoal-900/5"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <nav aria-label={labels.nav} className="flex-1 pt-4 [@media(max-height:48rem)]:pt-2">
            <ul className="divide-y divide-(--border) border-b border-(--border)">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 font-serif text-[2.25rem] leading-tight text-olive-800 italic [@media(max-height:48rem)]:py-2"
                  >
                    {item.label}
                    <ArrowUpRightIcon className="size-5 text-charcoal-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <ButtonLink href={bookingHref} locale={locale} size="lg" className="w-full">
              {bookLabel}
            </ButtonLink>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              {whatsappHref && (
                <ButtonLink href={whatsappHref} locale={locale} variant="link">
                  {labels.whatsapp} <ArrowUpRightIcon />
                </ButtonLink>
              )}
              <ButtonLink href={directionsHref} locale={locale} variant="link">
                {labels.directions} <ArrowUpRightIcon />
              </ButtonLink>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6">
              <p className="text-sm text-charcoal-600">{locationLabel}</p>
              {languageSwitcher}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
