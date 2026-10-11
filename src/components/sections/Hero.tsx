import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail, Server } from "lucide-react";

import { LinkedinIcon } from "@/components/icons";
import { ButtonLink, Container, Pill } from "@/components/ui";
import { experiences, projectCount } from "@/constants/experience";
import { HERO } from "@/constants/profile";
import { SITE, SOCIAL_LINKS } from "@/constants/site";

/**
 * Entrance animation is pure CSS so the hero paints immediately on first load,
 * before any JavaScript has run. Each element gets a staggered delay.
 */
const RISE = "animate-rise motion-reduce:animate-none";
const delay = (step: number): CSSProperties => ({
  animationDelay: `${step * 90}ms`,
});

const sprinklrRoles = experiences.filter(
  (experience) => experience.company === SITE.company.name
);
const firstRole = sprinklrRoles[sprinklrRoles.length - 1]?.role ?? "";
const latestRole = sprinklrRoles[0]?.role ?? "";

const getStats = (
  years: number
): { value: ReactNode; label: string }[] => [
  { value: `${years}+`, label: "Years of experience" },
  { value: projectCount, label: "Projects contributed to" },
  {
    value: `${firstRole.split(" ").pop()} → ${latestRole.split(" ")[0]}`,
    label: `Growth at ${SITE.company.name}`,
  },
];

const Portrait = ({ years }: { years: number }) => (
  <div className="relative mx-auto w-60 sm:w-72 lg:ml-auto lg:w-full lg:max-w-[22rem]">
    <div
      aria-hidden
      className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-tr from-accent/35 via-violet-glow/20 to-transparent blur-2xl"
    />
    <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface shadow-card">
      <Image
        src={SITE.photo}
        alt={`Portrait of ${SITE.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 22rem, (min-width: 640px) 18rem, 15rem"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-canvas/60 via-transparent to-transparent"
      />
    </div>

    <div className="absolute bottom-10 -left-5 animate-float rounded-2xl border border-line-strong bg-surface/90 px-4 py-3 shadow-card backdrop-blur-md motion-reduce:animate-none sm:-left-8">
      <p className="font-mono text-[10px] tracking-[0.25em] text-fg-subtle uppercase">
        Currently
      </p>
      <p className="mt-1 text-sm font-semibold text-fg">{SITE.role}</p>
      <p className="text-xs text-accent">@ {SITE.company.name}</p>
    </div>

    <div className="absolute top-8 -right-4 animate-float-delayed rounded-2xl border border-line-strong bg-surface/90 px-4 py-3 text-center shadow-card backdrop-blur-md motion-reduce:animate-none sm:-right-6">
      <p className="font-display text-2xl font-bold text-accent">{years}+</p>
      <p className="font-mono text-[10px] tracking-[0.25em] text-fg-subtle uppercase">
        years
      </p>
    </div>
  </div>
);

export const Hero = ({ yearsOfExperience }: { yearsOfExperience: number }) => {
  const linkedin = SOCIAL_LINKS.find((link) => link.id === "linkedin");
  const stats = getStats(yearsOfExperience);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p
              className={`inline-flex items-center gap-2.5 font-mono text-sm text-accent ${RISE}`}
              style={delay(0)}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {HERO.greeting}
            </p>

            <h1
              className={`mt-5 font-display text-5xl leading-[1.05] font-bold tracking-tight text-fg sm:text-6xl lg:text-7xl ${RISE}`}
              style={delay(1)}
            >
              {HERO.headline}
              <span className="text-accent">.</span>
            </h1>

            <p
              className={`mt-4 font-display text-xl font-semibold text-fg-muted sm:text-2xl lg:text-3xl ${RISE}`}
              style={delay(2)}
            >
              {SITE.role} <span className="text-fg-subtle">@</span>{" "}
              <a
                href={SITE.company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gradient-accent underline-offset-8 hover:underline"
              >
                {SITE.company.name}
              </a>
            </p>

            <p
              className={`mt-6 max-w-xl text-base leading-relaxed text-pretty text-fg-muted sm:text-lg ${RISE}`}
              style={delay(3)}
            >
              {HERO.intro(yearsOfExperience)}
            </p>

            <ul
              aria-label="Core technologies"
              className={`mt-5 flex flex-wrap gap-2 ${RISE}`}
              style={delay(4)}
            >
              {HERO.stack.map((tech) => (
                <li key={tech}>
                  <Pill active>{tech}</Pill>
                </li>
              ))}
            </ul>

            <p
              className={`mt-4 inline-flex items-start gap-2 text-sm text-fg-subtle ${RISE}`}
              style={delay(5)}
            >
              <Server className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {HERO.focusNote}
            </p>

            <div
              className={`mt-8 flex flex-wrap items-center gap-3 ${RISE}`}
              style={delay(6)}
            >
              <ButtonLink href="#experience">
                <ArrowDown className="size-4" aria-hidden />
                View experience
              </ButtonLink>
              <ButtonLink href={`mailto:${SITE.email}`} variant="secondary">
                <Mail className="size-4" aria-hidden />
                Get in touch
              </ButtonLink>
              {linkedin ? (
                <ButtonLink href={linkedin.href} variant="ghost">
                  <LinkedinIcon className="size-4" aria-hidden />
                  LinkedIn
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </ButtonLink>
              ) : null}
            </div>

            <dl
              className={`mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-8 sm:gap-6 ${RISE}`}
              style={delay(7)}
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs text-fg-subtle sm:text-sm">
                    {label}
                  </dt>
                  <dd className="font-display text-xl font-bold text-fg sm:text-3xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="order-1 animate-pop motion-reduce:animate-none lg:order-2 lg:col-span-5"
            style={{ animationDelay: "180ms" }}
          >
            <Portrait years={yearsOfExperience} />
          </div>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to the about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-fg-subtle transition-colors hover:text-fg lg:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-line-strong p-1">
          <span className="size-1.5 animate-scroll-cue rounded-full bg-accent motion-reduce:animate-none" />
        </span>
      </a>
    </section>
  );
};
