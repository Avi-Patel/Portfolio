import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";

import { Card, Pill, Reveal, Section } from "@/components/ui";
import { FOCUS_AREAS, SKILL_GROUPS, type FocusLevel } from "@/constants/profile";

const LEVELS: Record<FocusLevel, { label: string; width: string }> = {
  experienced: { label: "Experienced", width: "92%" },
  growing: { label: "Growing", width: "38%" },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export const Skills = ({ yearsOfExperience }: { yearsOfExperience: number }) => {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="skills"
      eyebrow="03 · Skills"
      title="Skills & Tooling"
      lead="Deep frontend expertise, with backend work now entering the mix."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {FOCUS_AREAS.map(({ id, title, icon: Icon, level, note }, index) => {
          const meta = LEVELS[level];
          const isExperienced = level === "experienced";

          return (
            <Reveal key={id} delay={index * 0.08}>
              <Card className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={clsx(
                        "flex size-9 shrink-0 items-center justify-center rounded-xl",
                        isExperienced
                          ? "bg-accent-soft text-accent"
                          : "bg-white/5 text-fg-muted"
                      )}
                    >
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-fg">
                        {title}
                      </h3>
                      <p className="text-xs text-fg-subtle">
                        {note(yearsOfExperience)}
                      </p>
                    </div>
                  </div>
                  <Pill size="sm" active={isExperienced}>
                    {meta.label}
                  </Pill>
                </div>
                <div
                  role="img"
                  aria-label={`${title}: ${meta.label}`}
                  className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5"
                >
                  <motion.div
                    className={clsx(
                      "h-full rounded-full",
                      isExperienced
                        ? "bg-linear-to-r from-accent-deep to-accent"
                        : "bg-fg-subtle"
                    )}
                    initial={reduceMotion ? false : { width: 0 }}
                    whileInView={{ width: meta.width }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE, delay: 0.25 }}
                  />
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {SKILL_GROUPS.map(({ id, title, icon: Icon, skills }, index) => (
          <Reveal key={id} delay={index * 0.08} className="h-full">
            <Card interactive className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-semibold text-fg">
                  {title}
                </h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill}>
                    <Pill>{skill}</Pill>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
