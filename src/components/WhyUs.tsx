"use client";

import { whyUs } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Why Lifecare"
          index="02"
          title="The reasons the reviews say five stars."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-slate/12 bg-slate/12 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06} className="bg-paper">
              <div className="flex h-full flex-col p-6">
                <span className="font-mono text-2xl font-semibold text-vital">
                  {w.stat}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{w.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
