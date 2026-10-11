import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, Calendar } from "lucide-react";

import { Card, Pill } from "@/components/ui";
import type { Experience } from "@/constants/experience";

const Label = ({ children }: { children: ReactNode }) => (
  <h4 className="font-mono text-[11px] font-medium tracking-[0.25em] text-fg-subtle uppercase">
    {children}
  </h4>
);

const Bullet = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3 text-sm leading-relaxed text-fg-muted sm:text-[15px]">
    <span
      aria-hidden
      className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent"
    />
    <span>{children}</span>
  </li>
);

export const ExperienceCard = ({
  experience,
  duration,
  isCurrent,
}: {
  experience: Experience;
  duration: string;
  isCurrent: boolean;
}) => {
  const { role, company, companyUrl, from, to, majorProjects, others, skills } =
    experience;

  const [selectedId, setSelectedId] = useState<string | undefined>(
    () => majorProjects.find((project) => project.description?.length)?.id
  );
  const selected = majorProjects.find((project) => project.id === selectedId);

  return (
    <Card
      as="article"
      className="p-6 transition-colors duration-300 hover:border-line-strong sm:p-8"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div>
          <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">
            {role}
          </h3>
          <p className="mt-1.5 flex items-center gap-2 text-sm">
            <Building2 className="size-4 text-accent" aria-hidden />
            {companyUrl ? (
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                {company}
              </a>
            ) : (
              <span className="font-semibold text-accent">{company}</span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-fg-muted sm:flex-col sm:items-end">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden />
            <span className="tabular-nums">
              {from} – {to}
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            {isCurrent ? (
              <Pill size="sm" active>
                Current
              </Pill>
            ) : null}
            {duration ? (
              <span className="font-mono text-xs text-fg-subtle">
                {duration}
              </span>
            ) : null}
          </span>
        </div>
      </header>

      <div className="mt-6">
        <Label>Projects</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {majorProjects.map((project) => {
            const hasDetails = Boolean(project.description?.length);

            return (
              <Pill
                key={project.id}
                active={project.id === selectedId}
                onClick={
                  hasDetails
                    ? () =>
                        setSelectedId((current) =>
                          current === project.id ? undefined : project.id
                        )
                    : undefined
                }
              >
                {project.project}
              </Pill>
            );
          })}
        </div>

        <AnimatePresence initial={false} mode="wait">
          {selected?.description?.length ? (
            <motion.div
              key={selected.id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2.5 rounded-xl border border-line bg-white/[0.02] p-4 sm:p-5">
                {selected.description.map((sentence) => (
                  <Bullet key={sentence}>{sentence}</Bullet>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {others?.length ? (
        <div className="mt-6">
          <Label>Highlights</Label>
          <ul className="mt-3 space-y-2.5">
            {others.map((sentence) => (
              <Bullet key={sentence}>{sentence}</Bullet>
            ))}
          </ul>
        </div>
      ) : null}

      {skills?.length ? (
        <div className="mt-6 border-t border-line pt-5">
          <Label>Skills</Label>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill}>
                <Pill size="sm">{skill}</Pill>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  );
};
