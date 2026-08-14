import { motion } from "framer-motion";
import { Check, AlertCircle } from "lucide-react";
import { FIRST_RELEASE } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

export default function FirstRelease() {
  return (
    <Section id="first-release">
      <SectionHeading
        eyebrow="First Release"
        heading={FIRST_RELEASE.heading}
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 relative">
        <div className="hidden lg:block absolute top-0 left-0 right-0 h-px">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-full bg-gradient-to-r from-accent-300 via-accent-400 to-accent-300"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 lg:pt-8">
          {FIRST_RELEASE.months.map((month, i) => (
            <Reveal key={month.label} direction="up" delay={i * 0.15}>
              <div className="relative">
                <div className="hidden lg:flex absolute -top-8 left-0 w-3 h-3 rounded-full bg-accent-500 ring-4 ring-accent-100" />
                <Card className="p-6 h-full flex flex-col" hover>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-accent-600 uppercase">
                    {month.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-ink-950">{month.title}</h3>
                  <ul className="mt-4 space-y-2 flex-1">
                    {month.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-600">
                        <Check size={14} className="text-accent-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-10 max-w-2xl mx-auto flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 px-5 py-4">
          <AlertCircle size={18} className="text-amber-600 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-900 leading-relaxed">{FIRST_RELEASE.note}</p>
        </div>
      </Reveal>
    </Section>
  );
}
