import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { isExternalHref } from "@/lib/cta";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft select-none focus-visible:outline-2 focus-visible:outline-offset-3 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Main action on light surfaces. */
        primary:
          "bg-forest-800 text-cream-50 shadow-soft hover:bg-forest-700 focus-visible:outline-forest-600",
        /** Main action on photos and dark surfaces. */
        light:
          "bg-cream-50 text-charcoal-900 shadow-soft hover:bg-white focus-visible:outline-cream-50",
        /** Secondary action on light surfaces. */
        outline:
          "border border-charcoal-900/20 text-charcoal-900 hover:border-charcoal-900/40 hover:bg-charcoal-900/[0.04] focus-visible:outline-forest-600",
        /** Secondary action on photos and dark surfaces. */
        "outline-light":
          "border border-cream-50/50 text-cream-50 backdrop-blur-[2px] hover:border-cream-50 hover:bg-cream-50/10 focus-visible:outline-cream-50",
        /** Warm accent for the single most important action in a dark section. */
        ember:
          "bg-ember-500 text-charcoal-900 shadow-soft hover:bg-ember-400 focus-visible:outline-ember-400",
      },
      size: {
        sm: "h-10 px-4 text-sm",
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
