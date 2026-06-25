"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const dayOrder = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Visit() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(dayOrder[new Date().getDay()]);
  }, []);

  return (
    <section id="visit" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Find us"
          index="04"
          title="Visit Lifecare."
          intro="Walk in or book ahead on WhatsApp. We are on the 1st floor on Saraswathipuram Main Road, below Spin Salon."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Details */}
          <div className="space-y-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-vital">
                Address
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
              </p>
              <a
                href={clinic.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-vital underline-offset-4 hover:underline"
              >
                Get directions
              </a>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-vital">
                Hours
              </h3>
              <table className="mt-3 w-full max-w-xs text-sm">
                <tbody>
                  {clinic.hours.map((h) => {
                    const isToday = today === h.day;
                    return (
                      <tr
                        key={h.day}
                        className={`border-b border-slate/10 ${
                          isToday ? "text-ink" : "text-slate"
                        }`}
                      >
                        <td className="py-2 font-medium">
                          {h.day}
                          {isToday && (
                            <span className="ml-2 rounded-full bg-vital/12 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-vital">
                              Today
                            </span>
                          )}
                        </td>
                        <td className="py-2 text-right font-mono tabular-nums">
                          {h.value}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-vital">
                Payments
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {clinic.payments.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-slate/20 px-3 py-1 text-xs text-slate"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-vital px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Book a test
            </a>
          </div>

          {/* Map */}
          <Reveal className="overflow-hidden rounded-lg border border-slate/15 bg-mist">
            <iframe
              src={clinic.mapsEmbed}
              title="Map to Lifecare Diagnostic Centre"
              className="h-full min-h-[420px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
