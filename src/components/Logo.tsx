import { logoInner } from "./logo-markup";

/**
 * Official Vyberide logo (source: public/brand/vyberide-logo.svg).
 * The wordmark inherits `color`, so it reads in paper on dark sections and forest on light.
 */
export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 34"
      fill="none"
      className={className}
      role="img"
      aria-label="Vyberide"
      dangerouslySetInnerHTML={{ __html: logoInner }}
    />
  );
}
