"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  /** small mono label shown at the left, like a scale reading */
  label?: string;
  /** number of tick marks across the rule */
  ticks?: number;
  /** color theme: on light paper (default) or on dark ink surfaces */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The calibrated baseline rule — a 1px line with evenly spaced vital ticks
 * and a tiny mono label, sitting under section eyebrows. Ticks draw in
 * left-to-right on scroll. The page's structural signature.
 */
export default function CalibratedRule({
  label,
  ticks = 24,
  tone = "light",
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const line = tone === "dark" ? "bg-white/20" : "bg-slate/30";
  const tick = "bg-vital";
  const text = tone === "dark" ? "text-white/55" : "text-slate";

  return (
    <div className={`flex items-end gap-3 ${className}`}>
      {label && (
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.18em] ${text} shrink-0 pb-[3px]`}
        >
          {label}
        </span>
      )}
      <div className="relative h-3 flex-1">
        <div className={`absolute bottom-0 left-0 right-0 h-px ${line}`} />
        <motion.div
          className="absolute bottom-0 left-0 right-0 flex justify-between"
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          aria-hidden
        >
          {Array.from({ length: ticks }).map((_, i) => (
            <span
              key={i}
              className={`${tick} w-px`}
              style={{ height: i % 4 === 0 ? "12px" : "6px", opacity: i % 4 === 0 ? 0.95 : 0.5 }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
