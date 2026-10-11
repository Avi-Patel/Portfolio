import { ArrowUpRight, Calendar } from "lucide-react";

import { Card, Pill, Reveal, Section } from "@/components/ui";
import { EDUCATION, INTERESTS } from "@/constants/profile";

export const Education = () => {
  const EducationIcon = EDUCATION.icon;
  const InterestsIcon = INTERESTS.icon;

  return (
    <Section
      id="education"
      eyebrow="04 · Education & Interests"
      title="Beyond the code"
      lead="Where I studied, and what I enjoy when I step away from the keyboard."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <Card interactive className="flex h-full flex-col p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <EducationIcon className="size-5" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-semibold text-fg">
                Education
              </h3>
            </div>

            <div className="mt-6 flex flex-1 flex-col">
              <p className="font-display text-xl font-bold text-fg sm:text-2xl">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 text-base text-fg-muted">{EDUCATION.field}</p>
              <a
                href={EDUCATION.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-start gap-1.5 text-accent"
              >
                <span>
                  <span className="font-semibold">{EDUCATION.institute}</span>
                  <span className="block text-xs text-fg-subtle">
                    {EDUCATION.instituteFull}
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
              <p className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs text-fg-subtle">
                <Calendar className="size-3.5" aria-hidden />
                {EDUCATION.from} – {EDUCATION.to}
              </p>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <Card interactive className="flex h-full flex-col p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <InterestsIcon className="size-5" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-semibold text-fg">
                {INTERESTS.title}
              </h3>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {INTERESTS.items.map((interest) => (
                <li key={interest}>
                  <Pill className="px-4 py-2">{interest}</Pill>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
};
