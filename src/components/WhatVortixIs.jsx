import { motion } from "framer-motion";
import { ChevronRight, ChevronDown, GitBranch } from "lucide-react";
import { WHAT_VORTIX_IS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

function SpineArrow({ delay }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex items-center justify-center shrink-0"
    >
      <motion.div
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <ChevronRight className="text-accent-400 hidden sm:block" size={22} strokeWidth={2.5} />
        <ChevronDown className="text-accent-400 sm:hidden" size={22} strokeWidth={2.5} />
      </motion.div>
    </motion.div>
  );
}

export default function WhatVortixIs() {
  return (
    <Section id="what-is-vortix" className="bg-ink-50/40">
      <SectionHeading
        eyebrow="What VORTIX Is"
        heading={WHAT_VORTIX_IS.heading}
        body={WHAT_VORTIX_IS.body}
        align="center"
        className="mx-auto"
      />

      <div className="mt-16">
        {/* Spine */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 max-w-4xl mx-auto">
          {WHAT_VORTIX_IS.spine.map((node, i) => (
            <div key={node.id} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2 w-full sm:w-auto">
              <Reveal delay={i * 0.12} direction="up" className="w-full sm:w-auto">
                <Card
                  className={`px-6 py-4 text-center w-full sm:min-w-[190px] ${
                    i === 2 ? "border-accent-300 ring-1 ring-accent-100 bg-gradient-to-b from-accent-50/60 to-white" : ""
                  }`}
                >
                  <p className="font-display font-bold text-ink-950 text-sm sm:text-base">{node.label}</p>
                  <p className="mt-1 text-xs text-ink-400">{node.sublabel}</p>
                </Card>
              </Reveal>
              {i < WHAT_VORTIX_IS.spine.length - 1 && <SpineArrow delay={i * 0.12 + 0.06} />}
            </div>
          ))}
        </div>

        {/* Connector from core down to bus */}
        <div className="flex justify-center">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            style={{ transformOrigin: "top" }}
            className="w-px h-10 bg-gradient-to-b from-accent-300 to-accent-200"
          />
        </div>

        {/* Bus line */}
        <div className="relative max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-px bg-accent-200"
          />
          <div className="mt-2 flex justify-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent-500 uppercase">
              <GitBranch size={12} />
              fans out in parallel
            </span>
          </div>
        </div>

        {/* Branches */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 max-w-5xl mx-auto">
          {WHAT_VORTIX_IS.branches.map((branch, i) => (
            <div key={branch.id} className="flex flex-col items-center">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.55 + i * 0.05 }}
                style={{ transformOrigin: "top" }}
                className="w-px h-6 bg-accent-200"
              />
              <Reveal delay={0.6 + i * 0.05} className="w-full">
                <Card className="px-4 py-4 text-center w-full">
                  <p className="font-semibold text-ink-900 text-sm">{branch.label}</p>
                  <p className="mt-1 text-xs text-ink-400 leading-snug">{branch.sublabel}</p>
                </Card>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      <Reveal delay={0.2}>
        <p className="mt-12 max-w-2xl mx-auto text-center text-sm text-ink-400 leading-relaxed">
          {WHAT_VORTIX_IS.disclaimer}
        </p>
      </Reveal>
    </Section>
  );
}
