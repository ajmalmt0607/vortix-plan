import { Plug, ClipboardCheck, ArrowLeftRight, UtensilsCrossed, Lock, TrendingUp, CheckCircle2 } from "lucide-react";
import { RISKS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

const ICONS = [Plug, ClipboardCheck, ArrowLeftRight, UtensilsCrossed, Lock, TrendingUp];

export default function Risks() {
  return (
    <Section id="risks" className="bg-ink-50/40">
      <SectionHeading
        eyebrow="Risks & Dependencies"
        heading={RISKS.heading}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {RISKS.items.map((risk, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={risk.title} delay={(i % 3) * 0.08} direction="up">
              <Card className="p-6 flex items-center gap-4">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-ink-50 border border-ink-100 text-ink-600 shrink-0">
                  <Icon size={19} />
                </span>
                <p className="font-semibold text-ink-900">{risk.title}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-500">
          <CheckCircle2 size={15} className="text-accent-500" />
          {RISKS.note}
        </div>
      </Reveal>
    </Section>
  );
}
