import { cn } from "@/lib/utils";

/**
 * Text wordmark echoing Aluna's existing identity: widely tracked capitals
 * in a light serif. Replace with an SVG logo when the official file is supplied.
 */
export function Wordmark({
  className,
  showDescriptor = true,
}: {
  className?: string;
  showDescriptor?: boolean;
}) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.375rem] font-light tracking-[0.42em] uppercase [font-variation-settings:'opsz'_144]">
        Aluna
      </span>
      {showDescriptor && (
        <span className="mt-1.5 text-[0.5625rem] font-semibold tracking-[0.5em] uppercase opacity-80">
          {" "}
          Campsite
        </span>
      )}
    </span>
  );
}
