"use client";

import { reviews, clinic } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Stars from "./Stars";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="In their words"
          index="03"
          title="What patients leave behind."
          intro={`Every one of the ${clinic.reviews} reviews points the same way.`}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal as="article" key={r.name} delay={i * 0.06}>
              <figure className="flex h-full flex-col rounded-lg border border-slate/12 bg-paper p-6 shadow-card">
                <Stars count={5} size={16} className="text-vital" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate/12 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-white">
                    {r.name.charAt(0)}
                  </span>
                  <span className="text-sm">
                    <span className="block font-semibold text-ink">{r.name}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                      Google review
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
