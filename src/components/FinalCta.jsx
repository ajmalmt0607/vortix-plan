import { Hammer, Plug, Rocket } from "lucide-react";
import { FINAL_CTA } from "../data/planData";
import Reveal from "./ui/Reveal";

const ICONS = [Hammer, Plug, Rocket];

export default function FinalCta() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.08] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/20 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-8 text-center">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
            {FINAL_CTA.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-ink-300 leading-relaxed text-balance">
            {FINAL_CTA.body}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {FINAL_CTA.cards.map((card, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={card.title} delay={0.15 + i * 0.1} direction="up">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm px-6 py-8 h-full transition-all duration-300 hover:bg-white/[0.07] hover:border-accent-400/40 hover:-translate-y-1">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent-500/15 border border-accent-400/30 text-accent-300 mb-5">
                    <Icon size={20} />
                  </span>
                  <p className="text-xs font-bold tracking-[0.16em] text-accent-300 uppercase mb-2">
                    {card.title}
                  </p>
                  <p className="text-sm text-ink-200 leading-relaxed">{card.items}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
