"use client";

import Image from "next/image";
import { clinic } from "@/lib/clinic";
import CountUp from "./CountUp";
import CalibratedRule from "./CalibratedRule";
import Stars from "./Stars";

function CornerTicks() {
  // four corner ticks framing the photo, vital green
  const tick = "absolute h-4 w-4 border-vital";
  return (
    <>
      <span className={`${tick} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${tick} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${tick} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${tick} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-vital">
              Diagnostics &amp; Lab · {clinic.area}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-[3.4rem]">
              Accurate reports.
              <br />
              On time.
              <br />
              <span className="text-vital">Every single time.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
              A general diagnostic centre and lab in Nandini Layout, Bengaluru.
              Scans, lab reports and health checkups, handled clean and read
              right.
            </p>

            {/* Mono readout row */}
            <div className="mt-8 flex flex-wrap items-stretch gap-x-8 gap-y-4">
              <div className="flex flex-col">
                <span className="flex items-baseline gap-1 font-mono text-3xl font-semibold text-ink">
                  <CountUp to={5.0} decimals={1} />
                  <Stars count={5} size={15} className="ml-1 translate-y-[-3px] text-vital" />
                </span>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                  Google rating
                </span>
              </div>
              <div className="hidden w-px bg-slate/20 sm:block" />
              <div className="flex flex-col">
                <span className="font-mono text-3xl font-semibold text-ink">
                  <CountUp to={clinic.reviews} />
                </span>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                  Reviews
                </span>
              </div>
              <div className="hidden w-px bg-slate/20 sm:block" />
              <div className="flex flex-col">
                <span className="font-mono text-3xl font-semibold text-vital">On time</span>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
                  Reports
                </span>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-vital px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Book a test
              </a>
              <a
                href="#visit"
                className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-mist"
              >
                Get directions
              </a>
            </div>
          </div>

          {/* Photo, framed with ink border + corner ticks */}
          <div className="relative">
            <div className="relative mx-auto max-w-md border border-ink/80 p-2">
              <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                <Image
                  src="/images/storefront.jpg"
                  alt="Lifecare Diagnostic Centre building with the blue signboard, Nandini Layout, Bengaluru"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="object-cover"
                />
              </div>
              <CornerTicks />
            </div>
            <span className="mt-3 block text-center font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
              Saraswathipuram Main Rd · JS Nagar
            </span>
          </div>
        </div>

        <CalibratedRule label="00" ticks={28} className="mt-14" />
      </div>
    </section>
  );
}
