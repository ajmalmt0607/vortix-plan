import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { CAPABILITY_GROUPS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import Section from "./ui/Section";

const APPROACH_META = {
  build: { label: "Build", variant: "build" },
  integrate: { label: "Integrate", variant: "integrate" },
  mixed: { label: "Build + Integrate", variant: "confirm" },
};

function GroupCard({ group, index }) {
  const [open, setOpen] = useState(false);
  const meta = APPROACH_META[group.approach];

  return (
    <Reveal delay={(index % 3) * 0.06}>
      <div
        className={`bg-white border rounded-2xl shadow-[0_1px_2px_rgba(14,20,40,0.04),0_8px_24px_-8px_rgba(14,20,40,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(14,20,40,0.06),0_20px_40px_-12px_rgba(31,41,76,0.16)] ${
          open ? "border-accent-200" : "border-ink-100"
        }`}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <div>
            <p className="font-display font-bold text-ink-950">{group.name}</p>
            <p className="mt-1 text-xs text-ink-400">{group.items.length} capabilities</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Badge variant={meta.variant}>{meta.label}</Badge>
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={18} className="text-ink-400" />
            </motion.span>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-1 border-t border-ink-100">
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-600">
                      <Check size={14} className="text-accent-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function CapabilityMap() {
  return (
    <Section id="capabilities" className="bg-ink-50/40">
      <SectionHeading
        eyebrow="Capability Map"
        heading="Every capability, clearly mapped."
        body="Grouped by function. Click a group to see the individual capabilities inside it."
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CAPABILITY_GROUPS.map((group, i) => (
          <GroupCard key={group.id} group={group} index={i} />
        ))}
      </div>
    </Section>
  );
}
