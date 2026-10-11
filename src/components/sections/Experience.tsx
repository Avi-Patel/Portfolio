import clsx from "clsx";

import { ExperienceCard } from "@/components/sections/ExperienceCard";
import { Reveal, Section } from "@/components/ui";
import { experiences } from "@/constants/experience";

export const Experience = ({
  currentRoleDuration,
}: {
  currentRoleDuration: string;
}) => (
  <Section
    id="experience"
    eyebrow="02 · Experience"
    title="My Experience"
    lead="From intern to Lead Product Engineer — a timeline of what I've built and shipped along the way."
  >
    <div className="relative">
      <div
        aria-hidden
        className="absolute top-3 bottom-3 left-3.5 w-px -translate-x-1/2 bg-linear-to-b from-accent via-line-strong to-transparent sm:left-4"
      />
      <ol className="space-y-8 sm:space-y-10">
        {experiences.map((experience, index) => {
          const isCurrent = experience.to === "Present";

          return (
            <li
              key={`${experience.company}-${experience.role}`}
              className="relative pl-10 sm:pl-14"
            >
              <span
                aria-hidden
                className="absolute top-7 left-0 flex size-7 items-center justify-center rounded-full border border-line-strong bg-canvas sm:size-8"
              >
                <span
                  className={clsx(
                    "size-2 rounded-full",
                    isCurrent
                      ? "bg-accent shadow-[0_0_14px_rgb(251_191_36/0.9)]"
                      : "bg-fg-subtle"
                  )}
                />
              </span>
              <Reveal delay={Math.min(index, 3) * 0.05}>
                <ExperienceCard
                  experience={experience}
                  duration={
                    experience.duration ?? (isCurrent ? currentRoleDuration : "")
                  }
                  isCurrent={isCurrent}
                />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  </Section>
);
