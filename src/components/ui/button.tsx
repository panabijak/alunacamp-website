import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { isExternalHref } from "@/lib/cta";
import { cn } from "@/lib/utils";

/**
 * One button system: a square, filled main action and a text-link secondary
 * with an arrow, both set in small tracked capitals like the section labels.
 * On a fine pointer the fill steps toward the ink and the box steps up 1px; a
 * press sinks it below rest. Arrows nudge 3px.
 */
export const buttonVariants = cva(
  [
    "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 font-medium tracking-[0.14em] whitespace-nowrap uppercase select-none",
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
          "bg-forest-800 text-cream-50 focus-visible:outline-forest-600",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-forest-900 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** The main action on the dark brand band. */
        light: [
          "bg-cream-50 text-charcoal-900 focus-visible:outline-cream-50",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-cream-200 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action on the hero photograph. */
        "outline-light": [
          "border border-cream-50/60 text-cream-50 focus-visible:outline-cream-50",
          "pointer-fine:hover:-translate-y-px pointer-fine:hover:border-cream-50 pointer-fine:hover:bg-cream-50/10 pointer-fine:hover:duration-150",
          "active:translate-y-px active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action: a text link with an arrow, on light grounds. */
        link: [
          "relative h-auto! link-draw px-0! text-charcoal-900 focus-visible:outline-forest-600",
          // A 44px tap area around the text without moving the underline.
          "after:absolute after:inset-x-0 after:-inset-y-2.5",
          "active:scale-[0.985] active:duration-[90ms]",
        ],
        /** Secondary action on the dark brand band. */
        "link-light": [
          "relative h-auto! link-draw px-0! text-cream-50 focus-visible:outline-cream-50",
          "after:absolute after:inset-x-0 after:-inset-y-2.5",
          "active:scale-[0.985] active:duration-[90ms]",
        ],
      },
      size: {
        sm: "h-10 px-5 text-[0.75rem]",
        md: "h-12 px-6 text-[0.8125rem]",
        lg: "h-14 px-8 text-[0.8125rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonLinkProps = ButtonVariantProps &
  Omit<ComponentProps<"a">, "href"> & {
    href: string;
    children: ReactNode;
  };

/**
 * A link styled as a button. Internal routes use next/link; external URLs
 * open in a new tab with safe rel attributes.
 */
export function ButtonLink({
  href,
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
        <span className="sr-only"> (opens in a new tab)</span>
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
