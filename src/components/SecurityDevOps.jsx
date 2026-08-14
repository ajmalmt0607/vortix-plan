import { ShieldCheck, ServerCog, Info } from "lucide-react";
import { SECURITY_DEVOPS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

function Column({ icon: Icon, title, items, delay }) {
  return (
    <Reveal delay={delay} direction={delay === 0 ? "right" : "left"}>
      <Card className="p-6 sm:p-7 h-full" hover={false}>
        <div className="flex items-center gap-2.5 mb-5">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent-50 border border-accent-100 text-accent-600">
            <Icon size={17} />
          </span>
          <p className="text-xs font-bold tracking-[0.14em] text-ink-500 uppercase">{title}</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink-600">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-400 mt-1.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}

export default function SecurityDevOps() {
  return (
    <Section id="security-devops" className="bg-ink-50/40">
      <SectionHeading
        eyebrow="Security & DevOps"
        heading={SECURITY_DEVOPS.heading}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Column icon={ShieldCheck} title={SECURITY_DEVOPS.application.title} items={SECURITY_DEVOPS.application.items} delay={0} />
        <Column icon={ServerCog} title={SECURITY_DEVOPS.devops.title} items={SECURITY_DEVOPS.devops.items} delay={0.1} />
      </div>

      <Reveal delay={0.2}>
        <div className="mt-8 max-w-3xl mx-auto flex items-start gap-2.5">
          <Info size={15} className="text-ink-400 mt-0.5 shrink-0" />
          <p className="text-sm text-ink-400 leading-relaxed">{SECURITY_DEVOPS.note}</p>
        </div>
      </Reveal>
    </Section>
  );
}
