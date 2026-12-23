"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/types/content";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/icons";

/** Interface text, in the page's language. */
export type LightboxLabels = {
  viewer: string;
  close: string;
  previous: string;
  next: string;
  /** Prefix of a thumbnail's name, e.g. "View larger" → "View larger: Shaded walkways". */
  viewLarger: string;
};

type LightboxContextValue = { open: (index: number) => void; labels: LightboxLabels };
const LightboxContext = createContext<LightboxContextValue | null>(null);

/**
 * Wraps a server-rendered gallery grid. Thumbnails stay server components;
 * only this provider and the trigger buttons hydrate.
 */
export function LightboxProvider({
  images,
  labels,
  children,
}: {
  images: Pick<GalleryImage, "src" | "alt" | "width" | "height" | "caption" | "blurDataURL">[];
  labels: LightboxLabels;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const open = useCallback((i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  }, []);
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [step]);

  const current = images[index];

  return (
    <LightboxContext.Provider value={{ open, labels }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-label={labels.viewer}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-olive-950/95 p-0 text-butter-100 backdrop:bg-olive-950/70 open:animate-fade-quick"
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop area
        }}
        onTouchStart={(e) => (touchStartX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm text-butter-100/70" aria-live="polite">
                {index + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label={labels.close}
                className="inline-flex size-11 items-center justify-center rounded-full border border-butter-100/30 transition-colors hover:bg-butter-100/10"
              >
                <CloseIcon className="size-6" />
              </button>
            </div>

            <figure className="relative mx-4 flex-1 sm:mx-20">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                placeholder={current.blurDataURL ? "blur" : "empty"}
                blurDataURL={current.blurDataURL}
                sizes="100vw"
                quality={85}
                className="animate-fade-quick object-contain"
              />
            </figure>

            <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={labels.previous}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-butter-100/30 transition-colors hover:bg-butter-100/10"
              >
                <ChevronLeftIcon className="size-5" />
              </button>
              <p className="text-center font-serif text-lg italic">
                {current.caption ?? current.alt}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={labels.next}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-butter-100/30 transition-colors hover:bg-butter-100/10"
              >
                <ChevronRightIcon className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </LightboxContext.Provider>
  );
}

/** Button that opens the lightbox at a given photo. Wraps a server-rendered thumbnail. */
export function LightboxTrigger({
  index,
  label,
  className,
  children,
}: {
  index: number;
  /** Names a thumbnail-only trigger. Omit when the trigger has visible text. */
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(LightboxContext);
  return (
    <button
      type="button"
      onClick={() => ctx?.open(index)}
      aria-label={label ? `${ctx?.labels.viewLarger ?? ""}: ${label}` : undefined}
      aria-haspopup="dialog"
      className={className}
    >
      {children}
    </button>
  );
}
