import { Search, KeyRound, ShieldCheck, BookOpenCheck, GitMerge, Plug, FlaskConical, ArrowRight } from "lucide-react";
import { INTEGRATION_PROCESS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

const ICONS = [Search, KeyRound, ShieldCheck, BookOpenCheck, GitMerge, Plug, FlaskConical];

export default function IntegrationProcess() {
  return (
    <Section id="integration-process">
      <SectionHeading
        eyebrow="Why It Still Takes Time"
        heading={INTEGRATION_PROCESS.heading}
        body={INTEGRATION_PROCESS.body}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        {INTEGRATION_PROCESS.steps.map((step, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={step.step} delay={i * 0.07} direction="up">
              <Card className="p-4 h-full flex flex-col items-center text-center gap-2.5">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-50 border border-accent-100 text-accent-600">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <p className="text-[10px] font-bold tracking-[0.14em] text-ink-300 uppercase">
                  Step {step.step}
                </p>
                <p className="text-sm font-semibold text-ink-900 leading-snug">{step.title}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-14 max-w-3xl mx-auto">
          <p className="text-center text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase mb-4">
            Example
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {INTEGRATION_PROCESS.example.map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <span className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-sm">
                  {item}
                </span>
                {i < INTEGRATION_PROCESS.example.length - 1 && (
                  <ArrowRight size={16} className="text-accent-300 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
