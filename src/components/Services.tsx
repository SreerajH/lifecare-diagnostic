"use client";

import { services } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  XRayIcon,
  ScanIcon,
  BloodIcon,
  CheckupIcon,
  FitnessIcon,
  EcgIcon,
} from "./Icons";

const icons = [XRayIcon, ScanIcon, BloodIcon, CheckupIcon, FitnessIcon, EcgIcon];

export default function Services() {
  return (
    <section id="services" className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="What we run"
          index="01"
          title="Tests and scans, all under one roof."
          intro="Imaging, pathology and checkups handled on site, so your reports come back from one place, right and on time."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="article" key={s.name} delay={i * 0.05}>
                <div className="group relative h-full rounded-lg border border-slate/12 bg-paper p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <span className="text-ink">
                      <Icon />
                    </span>
                    <span className="font-mono text-[11px] text-slate/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 flex items-center gap-2 font-display text-lg font-semibold text-ink">
                    <span className="inline-block h-2 w-0 bg-vital transition-all duration-300 group-hover:w-3" />
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{s.line}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
