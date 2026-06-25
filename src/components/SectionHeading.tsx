import CalibratedRule from "./CalibratedRule";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  index: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  tone = "light",
}: Props) {
  const titleColor = tone === "dark" ? "text-white" : "text-ink";
  const introColor = tone === "dark" ? "text-white/70" : "text-slate";
  const eyebrowColor = "text-vital";

  return (
    <Reveal className="max-w-2xl">
      <span className={`font-mono text-xs uppercase tracking-[0.2em] ${eyebrowColor}`}>
        {eyebrow}
      </span>
      <CalibratedRule label={index} ticks={20} tone={tone} className="my-3" />
      <h2 className={`font-display text-3xl font-bold tracking-tight md:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${introColor}`}>{intro}</p>}
    </Reveal>
  );
}
