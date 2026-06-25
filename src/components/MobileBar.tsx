import { clinic } from "@/lib/clinic";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate/15 bg-paper/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl gap-2 px-4 py-3">
        <a
          href={`tel:${clinic.phoneRaw}`}
          className="flex-1 rounded-full border border-ink/15 py-2.5 text-center text-sm font-semibold text-ink"
        >
          Call
        </a>
        <a
          href={clinic.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.4] rounded-full bg-vital py-2.5 text-center text-sm font-semibold text-white"
        >
          Book a test
        </a>
      </div>
    </div>
  );
}
