import { clinic } from "@/lib/clinic";
import { PlusMark } from "./Icons";
import CalibratedRule from "./CalibratedRule";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <CalibratedRule ticks={40} tone="dark" className="mb-12" />

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-baseline font-display text-2xl font-bold tracking-tight">
              Lifecare
              <span className="ml-[2px] text-vital">
                <PlusMark className="inline-block translate-y-[1px]" />
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              General diagnostic centre and lab in {clinic.area}, Bengaluru.
              Accurate reports, on time, every single time.
            </p>
            <p className="mt-4 font-mono text-sm text-vital">
              {clinic.rating} ★ · {clinic.reviews} reviews
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <a href={`tel:${clinic.phoneRaw}`} className="hover:text-vital">
                  {clinic.phone}
                </a>
              </li>
              <li>
                <a
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-vital"
                >
                  Book on WhatsApp
                </a>
              </li>
              <li className="text-white/60">
                {clinic.address.line1}, {clinic.address.city} {clinic.address.zip}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              Hours
            </h4>
            <ul className="mt-4 space-y-1.5 font-mono text-sm text-white/80">
              <li>Mon–Sat &middot; 7:00 am – 9:30 pm</li>
              <li>Sun &middot; 7:00 am – 4:00 pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {2026} {clinic.name}. All rights reserved.</span>
          <span className="font-mono">{clinic.address.zip} · Bengaluru, Karnataka</span>
        </div>
      </div>
    </footer>
  );
}
