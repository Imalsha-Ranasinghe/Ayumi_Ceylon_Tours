import type { SVGProps } from "react";

/** The jet from the logo, flying up and to the right. Inherits `currentColor`. */
export function PlaneIcon({ size = 18, className = "", ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 -rotate-[28deg] ${className}`}
      {...props}
    >
      <path d="M22 12c0-.9-1-1.4-2.2-1.4h-5L9.4 3h-2l2.8 7.6H5.1L3.3 8.2H1.9L3 12l-1.1 3.8h1.4l1.8-2.4h5.1L7.4 21h2l5.4-7.6h5c1.2 0 2.2-.5 2.2-1.4Z" />
    </svg>
  );
}

/**
 * The logo's flight path: a dotted line and red swoosh with the jet at its tip.
 * The dotted line and jet use `currentColor` (pass a text color class, e.g. text-navy).
 * Decorative only; sized by the wrapper's width.
 */
export function PlaneTrail({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" aria-hidden="true" className={className}>
      <path d="M6 112C70 96 150 66 214 40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <path d="M2 118C80 108 166 82 236 48" stroke="var(--color-red)" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      <g className={animate ? "motion-safe:animate-plane-float" : undefined}>
        <g transform="translate(238 4) rotate(-28 36 36) scale(3)">
          <path
            fill="currentColor"
            d="M22 12c0-.9-1-1.4-2.2-1.4h-5L9.4 3h-2l2.8 7.6H5.1L3.3 8.2H1.9L3 12l-1.1 3.8h1.4l1.8-2.4h5.1L7.4 21h2l5.4-7.6h5c1.2 0 2.2-.5 2.2-1.4Z"
          />
        </g>
      </g>
    </svg>
  );
}

/** Small uppercase section label with the plane in front, as used across the site. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-2 inline-flex items-center gap-2 text-sm font-bold tracking-[.15em] text-red-deep ${className}`}>
      <PlaneIcon size={16} className="text-red" />
      {children}
    </p>
  );
}
