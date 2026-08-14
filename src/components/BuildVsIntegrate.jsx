import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { BUILD_VS_INTEGRATE, BUILD_VS_INTEGRATE_DISCLAIMER } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import Card from "./ui/Card";
import Section from "./ui/Section";

const APPROACH_META = {
  build: { label: "BUILD", variant: "build" },
  integrate: { label: "INTEGRATE", variant: "integrate" },
  confirm: { label: "INTEGRATE / CONFIRM", variant: "confirm" },
};

export default function BuildVsIntegrate() {
  return (
    <Section id="build-vs-integrate">
      <SectionHeading
        eyebrow="Build vs Integrate"
        heading="What should VORTIX build — and what should it connect?"
        align="center"
        className="mx-auto"
      />

      {/* Desktop table */}
      <Reveal delay={0.1}>
        <div className="mt-14 hidden md:block">
          <Card className="overflow-hidden" hover={false}>
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-ink-100 bg-ink-50/60">
                    <th className="px-5 py-3.5 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Capability
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Approach
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Initial Provider / Technology
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {BUILD_VS_INTEGRATE.map((row, i) => {
                    const meta = APPROACH_META[row.approach];
                    return (
                      <motion.tr
                        key={row.capability}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.5) }}
                        className="border-b border-ink-100 last:border-0 hover:bg-accent-50/30 transition-colors"
                      >
                        <td className="px-5 py-4 font-semibold text-ink-900 text-sm whitespace-nowrap">
                          {row.capability}
                        </td>
                        <td className="px-5 py-4">
                          <Badge variant={meta.variant}>{meta.label}</Badge>
                        </td>
                        <td className="px-5 py-4 text-sm text-ink-600">{row.provider}</td>
                        <td className="px-5 py-4 text-sm text-ink-500 leading-snug">{row.why}</td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </Reveal>

      {/* Mobile cards */}
      <div className="mt-10 md:hidden flex flex-col gap-3">
        {BUILD_VS_INTEGRATE.map((row, i) => {
          const meta = APPROACH_META[row.approach];
          return (
            <Reveal key={row.capability} delay={Math.min(i * 0.02, 0.4)}>
              <Card className="p-4" hover={false}>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-ink-900 text-sm">{row.capability}</p>
                  <Badge variant={meta.variant} className="shrink-0">
                    {meta.label}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-ink-700 font-medium">{row.provider}</p>
                <p className="mt-1.5 text-sm text-ink-500 leading-snug">{row.why}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-8 flex items-start gap-2.5 max-w-3xl mx-auto text-center justify-center">
          <Info size={15} className="text-ink-400 mt-0.5 shrink-0" />
          <p className="text-sm text-ink-400 leading-relaxed text-left sm:text-center">
            {BUILD_VS_INTEGRATE_DISCLAIMER}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
