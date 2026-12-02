"use client";

import Link from "next/link";
import { useRef } from "react";
import type { NavItem } from "@/config/navigation";
import { BOOK_LABEL } from "@/components/booking/book-stay-button";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

type MobileMenuProps = {
  items: NavItem[];
  bookingHref: string;
  directionsHref: string;
  whatsappHref: string | null;
  locationLabel: string;
};

/**
 * Full-screen mobile navigation built on the native <dialog> element, which
 * provides focus trapping, Escape-to-close and focus restoration for free.
 */
export function MobileMenu({
  items,
  bookingHref,
  directionsHref,
  whatsappHref,
  locationLabel,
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
        aria-label="Open menu"
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-current/10 lg:hidden"
      >
        <MenuIcon className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-cream-50 p-0 text-charcoal-900 backdrop:bg-charcoal-900/40 open:animate-fade-quick"
        onClick={(e) => {
          // Close when a link inside the menu is followed.
          if ((e.target as HTMLElement).closest("a")) close();
        }}
      >
        <div className="container-page flex h-full flex-col">
          <div className="flex h-(--header-height) shrink-0 items-center justify-between border-b border-(--border)">
            <Link href="/">
              <Wordmark className="sm:h-11" />
            </Link>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label="Close menu"
              className="-mr-1 inline-flex size-11 items-center justify-center rounded-full border border-charcoal-900/20 transition-colors hover:bg-charcoal-900/5"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 pt-4">
            <ul className="divide-y divide-(--border) border-b border-(--border)">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 font-serif text-[2.25rem] leading-tight text-olive-800 italic"
                  >
                    {item.label}
                    <ArrowUpRightIcon className="size-5 text-charcoal-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <ButtonLink href={bookingHref} size="lg" className="w-full">
              {BOOK_LABEL}
            </ButtonLink>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              {whatsappHref && (
                <ButtonLink href={whatsappHref} variant="link">
                  WhatsApp us <ArrowUpRightIcon />
                </ButtonLink>
              )}
              <ButtonLink href={directionsHref} variant="link">
                Get directions <ArrowUpRightIcon />
              </ButtonLink>
            </div>
            <p className="text-sm text-charcoal-600">{locationLabel}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
