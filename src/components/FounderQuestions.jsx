import { FOUNDER_QUESTIONS } from "../data/planData";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Section from "./ui/Section";

export default function FounderQuestions() {
  return (
    <Section id="questions">
      <SectionHeading
        eyebrow="Founder Decisions"
        heading={FOUNDER_QUESTIONS.heading}
        body="These decisions shape scope and provider selection. Answering them early keeps the first release focused."
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {FOUNDER_QUESTIONS.questions.map((q, i) => (
          <Reveal key={q} delay={(i % 2) * 0.08} direction="up">
            <Card className="p-5 flex items-start gap-4 h-full">
              <span className="font-display text-2xl font-extrabold text-accent-200 shrink-0 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-ink-800 font-medium leading-snug pt-0.5">{q}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
