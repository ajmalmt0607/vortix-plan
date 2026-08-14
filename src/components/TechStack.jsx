import { Code2, Server, Database, Cloud, Radio, Sparkles, Network } from "lucide-react";
import { TECH_STACK } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

const ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Infrastructure: Cloud,
  Realtime: Radio,
  AI: Sparkles,
  Architecture: Network,
};

export default function TechStack() {
  return (
    <Section id="technology">
      <SectionHeading
        eyebrow="Technology Stack"
        heading="A pragmatic, production-grade stack."
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TECH_STACK.map((group, i) => {
          const Icon = ICONS[group.title] ?? Code2;
          return (
            <Reveal key={group.title} delay={(i % 4) * 0.06} direction="up">
              <Card className="p-6 h-full">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-50 border border-accent-100 text-accent-600 mb-4">
                  <Icon size={18} />
                </span>
                <p className="font-display font-bold text-ink-950 mb-3">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-ink-500">
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
