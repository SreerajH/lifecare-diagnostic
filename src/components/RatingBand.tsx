"use client";

import { clinic, reviewTags } from "@/lib/clinic";
import CountUp from "./CountUp";
import Stars from "./Stars";
import Reveal from "./Reveal";

export default function RatingBand() {
  return (
    <section id="rating" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <div className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-vital">
              A perfect score
            </span>
            <span className="mt-2 flex items-start font-display text-[6rem] font-bold leading-none tracking-tight md:text-[8rem]">
              <CountUp to={5.0} decimals={1} />
            </span>
            <Stars count={5} size={22} className="mt-3 text-vital" />
          </div>

          <div className="md:pl-10 md:border-l md:border-white/15">
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
              From{" "}
              <span className="font-mono text-vital">{clinic.reviews}</span>{" "}
              verified Google reviews.
            </p>
            <p className="mt-3 max-w-lg text-white/70">
              Not rounded up. A flawless 5.0, earned one accurate, on-time report
              at a time.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {reviewTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-white/85"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
