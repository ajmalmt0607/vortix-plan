import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Pause, Play } from "lucide-react";
import { TRANSACTION_FLOW } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Section from "./ui/Section";

export default function TransactionFlow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const total = TRANSACTION_FLOW.steps.length;
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % total);
    }, 2400);
    return () => clearInterval(id);
  }, [playing, total]);

  const activeStep = TRANSACTION_FLOW.steps[active];

  return (
    <Section id="transaction-flow" className="bg-ink-50/40" >
      <div ref={sectionRef}>
        <SectionHeading
          eyebrow="From Order To Insight"
          heading={TRANSACTION_FLOW.heading}
          align="center"
          className="mx-auto"
        />

        <Reveal delay={0.1}>
          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-4 py-2 text-sm font-semibold text-accent-700">
              <ShoppingBag size={15} />
              {TRANSACTION_FLOW.example}
            </span>
          </div>
        </Reveal>

        {/* Stepper */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-ink-100 rounded-full hidden sm:block" />
            <motion.div
              className="absolute top-4 left-0 h-0.5 bg-accent-500 rounded-full hidden sm:block"
              animate={{ width: `${(active / (total - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="relative grid grid-cols-5 sm:grid-cols-10 gap-y-4 gap-x-1">
              {TRANSACTION_FLOW.steps.map((step, i) => (
                <button
                  key={step.step}
                  onClick={() => {
                    setActive(i);
                    setPlaying(false);
                  }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <motion.span
                    animate={{
                      scale: active === i ? 1.15 : 1,
                      backgroundColor: i <= active ? "#4338ca" : "#ffffff",
                      color: i <= active ? "#ffffff" : "#7981a8",
                      borderColor: i <= active ? "#4338ca" : "#ccd0e2",
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold group-hover:border-accent-400"
                  >
                    {step.step}
                  </motion.span>
                  <span
                    className={`hidden sm:block text-[10.5px] leading-tight text-center max-w-[70px] font-medium ${
                      active === i ? "text-accent-700" : "text-ink-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Active step detail */}
          <div className="mt-10 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-xl bg-white border border-accent-200 rounded-2xl shadow-[0_4px_12px_rgba(14,20,40,0.06),0_20px_40px_-12px_rgba(31,41,76,0.16)] px-7 py-7 text-center"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent-600 text-white text-sm font-bold mb-4">
                  {activeStep.step}
                </span>
                <h3 className="font-display text-xl font-bold text-ink-950">{activeStep.title}</h3>
                <p className="mt-2 text-ink-500 leading-relaxed">{activeStep.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-xs font-semibold text-ink-500 hover:border-accent-300 hover:text-accent-600 transition-colors"
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
              {playing ? "Pause walkthrough" : "Play walkthrough"}
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
