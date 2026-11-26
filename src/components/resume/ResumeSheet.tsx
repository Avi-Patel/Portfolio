import type { ReactNode } from "react";
import clsx from "clsx";

import { SheetHeader } from "@/components/resume/SheetHeader";
import { experiences, type Experience } from "@/constants/experience";
import { RESUME } from "@/constants/resume";

const bulletsFor = (experience: Experience) =>
  experience.resumeBullets ?? [
    ...experience.majorProjects.flatMap((project) => project.description ?? []),
    ...(experience.others ?? []),
  ];

const Section = ({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) => (
  <section className={clsx("mt-4.5", className)}>
    <h2 className="mb-2.5 flex items-center gap-3 font-display text-[8pt] font-bold tracking-[0.22em] text-amber-700 uppercase after:h-px after:flex-1 after:bg-neutral-200 after:content-['']">
      {title}
    </h2>
    {children}
  </section>
);

const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-800"
  >
    {children}
  </a>
);

const Bullets = ({ items }: { items: readonly string[] }) => (
  <ul className="list-disc space-y-[3px] pl-3.5 marker:text-amber-500">
    {items.map((item) => (
      <li key={item} className="pl-1 text-pretty">
        {item}
      </li>
    ))}
  </ul>
);

export const ResumeSheet = ({ yearsOfExperience }: { yearsOfExperience: number }) => (
  <article className="bg-white px-[16mm] py-[14mm] text-[9.2pt] leading-[1.4] text-neutral-800 shadow-xl print:p-0 print:shadow-none">
    <SheetHeader />

    <Section title="Summary">
      <p className="text-pretty">{RESUME.summary(yearsOfExperience)}</p>
    </Section>

    <Section title="Skills">
      <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
        {RESUME.skills.map((group) => (
          <p key={group.title}>
            <span className="font-semibold text-neutral-900">{group.title}: </span>
            <span className="text-neutral-700">{group.items.join(", ")}</span>
          </p>
        ))}
      </div>
    </Section>

    <Section title="Experience">
      <div className="space-y-2.5">
        {experiences.map((experience) => (
          <div key={`${experience.company}-${experience.role}`} className="break-inside-avoid">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[10.5pt] font-bold text-neutral-900">
                {experience.role}
                <span className="font-medium text-neutral-500"> · {experience.company}</span>
              </h3>
              <span className="shrink-0 text-[8.5pt] text-neutral-500 tabular-nums">
                {experience.from} – {experience.to}
              </span>
            </div>
            <div className="mt-1">
              <Bullets items={bulletsFor(experience)} />
            </div>
          </div>
        ))}
      </div>
    </Section>

    <div className="grid grid-cols-2 gap-x-8 break-inside-avoid">
      <Section title="Education">
        <p className="font-bold text-neutral-900">{RESUME.education.degree}</p>
        <p className="text-neutral-700">
          <ExternalLink href={RESUME.education.url}>{RESUME.education.institute}</ExternalLink>
          <span className="text-neutral-400"> · </span>
          <span className="tabular-nums">{RESUME.education.years}</span>
        </p>
        <p className="text-neutral-700">
          {RESUME.education.cgpa}
          <span className="text-neutral-400"> · </span>
          <ExternalLink href={RESUME.education.gradeCardUrl}>Grade card</ExternalLink>
        </p>
      </Section>
      <Section title="Achievements">
        <Bullets items={RESUME.achievements} />
      </Section>
    </div>
  </article>
);
