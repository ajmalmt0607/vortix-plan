import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, heading, body, align = "left", className = "" }) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-600 uppercase mb-3">
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight text-balance">
          {heading}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-base sm:text-lg text-ink-500 leading-relaxed text-balance">
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
