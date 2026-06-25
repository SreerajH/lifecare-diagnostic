"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Props = {
  to: number;
  decimals?: number;
  duration?: number;
  className?: string;
  suffix?: string;
};

export default function CountUp({
  to,
  decimals = 0,
  duration = 1100,
  className,
  suffix = "",
}: Props) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    if (started.current) return;
    started.current = true;

    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
      else setValue(to);
    };
    raf = requestAnimationFrame(step);
    // Safety net: if rAF is throttled (e.g. a backgrounded tab), still
    // settle on the real value rather than getting stuck at 0.
    const settle = setTimeout(() => setValue(to), duration + 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [to, duration, reduce]);

  return (
    <span className={className}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
