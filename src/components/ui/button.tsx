import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { newTabLabel } from "@/i18n/shared";
import { isExternalHref } from "@/lib/cta";
import { cn } from "@/lib/utils";

/**
 * One button system: a rounded pill for the main action and a text link with
 * an arrow for the secondary one. On a fine pointer the fill steps toward the
 * ink and the pill steps up 1px; a press sinks it below rest. Arrows nudge 3px.
 */
export const buttonVariants = cva(
  [
    "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap select-none",
    "transition-[background-color,color,border-color,transform] duration-[120ms] ease-out-soft",
    "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-150",
    "pointer-fine:hover:[&_svg]:translate-x-[3px]",
  ],
  {
    variants: {
      variant: {
        /** The main action on light grounds. */
        primary: [
          "bg-olive-800 text-butter-100 focus-visible:outline-olive-600",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-olive-950 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** The main action on the photograph. */
        light: [
          "bg-butter-100 text-olive-950 focus-visible:outline-butter-100",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-butter-200 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** The main action on olive grounds. */
        lime: [
          "bg-lime-400 text-olive-950 focus-visible:outline-lime-400",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-lime-300 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action on the hero photograph. */
        "outline-light": [
          "border border-butter-100/70 text-butter-100 focus-visible:outline-butter-100",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:border-butter-100 pointer-fine:hover:bg-butter-100/10 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action: a text link with an arrow, on light grounds. */
        link: [
          "relative h-auto! rounded-none link-draw px-0! text-olive-900 focus-visible:outline-olive-600",
          // A 44px tap area around the text without moving the underline.
          "after:absolute after:inset-x-0 after:-inset-y-2.5",
          "active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action on olive grounds. */
        "link-light": [
          "relative h-auto! rounded-none link-draw px-0! text-butter-100 focus-visible:outline-butter-100",
          "after:absolute after:inset-x-0 after:-inset-y-2.5",
          "active:scale-[0.985] active:duration-[90ms]",
        ],
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-6 text-[0.9375rem]",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonLinkProps = ButtonVariantProps &
  Omit<ComponentProps<"a">, "href"> & {
    href: string;
    /** Language of the page, for the screen-reader note on links that open a new tab. */
    locale: Locale;
    children: ReactNode;
  };

/**
 * A link styled as a button. Internal routes use next/link; external URLs
 * open in a new tab with safe rel attributes.
 */
export function ButtonLink({
  href,
  locale,
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
        <span className="sr-only"> {newTabLabel[locale]}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = ButtonVariantProps & ComponentProps<"button">;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
