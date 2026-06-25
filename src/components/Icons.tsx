import type { SVGProps } from "react";

const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function XRayIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 5v14" />
      <path d="M9 8c1 1.2 1 3.8 0 5M15 8c-1 1.2-1 3.8 0 5" />
      <path d="M9 16h6" />
    </svg>
  );
}

export function ScanIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3" />
      <path d="M4 12c2.5-2.4 5-2.4 7.5 0s5 2.4 7.5 0" />
    </svg>
  );
}

export function BloodIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3s5.5 6 5.5 9.5A5.5 5.5 0 0 1 12 18a5.5 5.5 0 0 1-5.5-5.5C6.5 9 12 3 12 3z" />
      <path d="M12 21v-3" />
      <path d="M9.5 12.5c0 1.4 1.1 2.5 2.5 2.5" />
    </svg>
  );
}

export function CheckupIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3v3h6V3" />
      <path d="M8.5 12l2 2 4-4" />
    </svg>
  );
}

export function FitnessIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M16 11a4 4 0 1 0-8 0v0a4 4 0 0 0 4 4" />
      <circle cx="12" cy="7" r="0" />
      <path d="M12 3a4 4 0 0 1 4 4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
      <path d="M12 15v3" />
    </svg>
  );
}

export function EcgIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M3 12h3l2-5 3 11 2.5-7 1.5 3H21" />
    </svg>
  );
}

/** The wordmark plus-cross, dotted in vital */
export function PlusMark(p: SVGProps<SVGSVGElement>) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z" />
    </svg>
  );
}
