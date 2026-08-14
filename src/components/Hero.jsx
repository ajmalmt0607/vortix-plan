import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { HERO } from "../data/planData";
import Reveal from "./ui/Reveal";
import Card from "./ui/Card";

export default function Hero() {
  return (
    <section id="overview" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-accent-100/60 to-transparent rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-8 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-accent-700 shadow-sm">
            <Layers size={13} strokeWidth={2.5} />
            {HERO.label}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-7 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-950 text-balance leading-[1.08]">
            {HERO.heading}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-ink-500 leading-relaxed text-balance">
            {HERO.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-11 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {HERO.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="p-5 h-full">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-accent-600 uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-ink-950">{stat.value}</p>
                  <p className="mt-2 text-sm text-ink-500 leading-snug">{stat.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-ink-400 max-w-2xl mx-auto">
            <ArrowRight size={14} className="shrink-0" />
            {HERO.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
