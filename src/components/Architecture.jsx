import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Database } from "lucide-react";
import { ARCHITECTURE } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

function Connector({ delay = 0 }) {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="hidden lg:flex items-center w-10 h-px bg-gradient-to-r from-accent-200 to-accent-300 relative"
      >
        <motion.span
          animate={{ left: ["0%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay }}
          className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-accent-500"
        />
        <ArrowRight size={16} className="text-accent-300 ml-auto -mr-1" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        whileInView={{ opacity: 1, scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        className="lg:hidden flex justify-center py-2"
      >
        <ArrowDown size={18} className="text-accent-300" />
      </motion.div>
    </div>
  );
}

export default function Architecture() {
  return (
    <Section id="architecture">
      <SectionHeading
        eyebrow="Complete Architecture"
        heading={ARCHITECTURE.heading}
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.3fr)_auto_minmax(0,1fr)] gap-6 items-start">
        {/* External systems */}
        <Reveal direction="right">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase mb-3 text-center lg:text-left">
              External Systems
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {ARCHITECTURE.external.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <Card className="px-3.5 py-2.5" hover={false}>
                    <p className="text-sm font-medium text-ink-700">{item}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <Connector delay={0.2} />

        {/* Core */}
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 bg-gradient-to-b from-accent-100/50 to-transparent rounded-3xl -z-10" />
            <Card className="p-6 border-accent-200 ring-1 ring-accent-100" hover={false}>
              <p className="text-center font-display font-extrabold text-lg text-accent-700 tracking-tight mb-4">
                {ARCHITECTURE.core.title}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ARCHITECTURE.core.items.map((item) => (
                  <div
                    key={item}
                    className="text-xs font-medium text-ink-700 bg-accent-50/70 border border-accent-100 rounded-lg px-2.5 py-2 text-center"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex justify-center my-3">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.3 }}
                style={{ transformOrigin: "top" }}
                className="w-px h-6 bg-ink-200"
              />
            </div>

            <div className="flex gap-3 justify-center">
              {ARCHITECTURE.dataLayer.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-ink-50 px-3.5 py-1.5 text-xs font-semibold text-ink-600"
                >
                  <Database size={12} />
                  {d}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Connector delay={0.35} />

        {/* Owned capabilities */}
        <Reveal direction="left">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase mb-3 text-center lg:text-left">
              VORTIX-Owned Capabilities
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {ARCHITECTURE.owned.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <Card className="px-3.5 py-2.5 border-accent-100 bg-accent-50/30" hover={false}>
                    <p className="text-sm font-medium text-accent-800">{item}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <p className="mt-12 max-w-2xl mx-auto text-center text-sm text-ink-400 leading-relaxed">
          {ARCHITECTURE.body}
        </p>
      </Reveal>
    </Section>
  );
}
