import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ROADMAP } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

const MILESTONE_SPANS = {
  "First Release": 1,
  "Core Product": 3,
  "Production V1": 1,
};

export default function Roadmap() {
  return (
    <Section id="roadmap" className="bg-ink-50/40">
      <SectionHeading
        eyebrow="Full Product Roadmap"
        heading={ROADMAP.heading}
        body={ROADMAP.summary}
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 overflow-x-auto scrollbar-thin -mx-6 px-6 sm:mx-0 sm:px-0">
        <div className="min-w-[880px] sm:min-w-0">
          {/* Milestone bar */}
          <Reveal>
            <div className="grid grid-cols-5 gap-3 mb-3">
              {ROADMAP.milestones.map((m) => (
                <div
                  key={m}
                  style={{ gridColumn: `span ${MILESTONE_SPANS[m]} / span ${MILESTONE_SPANS[m]}` }}
                  className="text-center"
                >
                  <span className="inline-block w-full rounded-full bg-accent-50 border border-accent-200 px-3 py-1.5 text-[11px] font-bold tracking-[0.1em] text-accent-700 uppercase">
                    {m}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Track line */}
          <div className="relative">
            <div className="absolute top-5 left-0 right-0 h-px bg-ink-200" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="absolute top-5 left-0 right-0 h-px bg-accent-400"
            />

            <div className="relative grid grid-cols-5 gap-3">
              {ROADMAP.phases.map((phase, i) => (
                <Reveal key={phase.phase} delay={i * 0.08} direction="up">
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 + 0.1, type: "spring", bounce: 0.5 }}
                      className="w-3 h-3 rounded-full bg-accent-500 ring-4 ring-white mb-4 relative z-10"
                    />
                    <Card className="p-4 w-full text-center min-h-[150px] flex flex-col">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-ink-400 uppercase">
                        {phase.phase}
                      </p>
                      <p className="mt-1.5 font-display font-bold text-ink-950 text-sm leading-snug flex-1">
                        {phase.title}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-accent-600">{phase.duration}</p>
                      {phase.items && (
                        <ul className="mt-3 pt-3 border-t border-ink-100 space-y-1.5 text-left">
                          {phase.items.map((item) => (
                            <li key={item} className="flex items-start gap-1.5 text-[11.5px] text-ink-500 leading-snug">
                              <Check size={12} className="text-accent-500 mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Reveal delay={0.2}>
        <p className="mt-10 max-w-2xl mx-auto text-center text-sm text-ink-400 leading-relaxed">
          {ROADMAP.note}
        </p>
      </Reveal>
    </Section>
  );
}
