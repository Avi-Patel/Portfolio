import type { CSSProperties } from "react";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";

import { LinkedinIcon } from "@/components/icons";
import { ButtonLink, Card, Reveal, Section } from "@/components/ui";
import { PROFILE_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";

const linkedin = SOCIAL_LINKS.find((link) => link.id === "linkedin");

/** Every public profile except email, which gets its own call to action. */
const profiles = [
  ...SOCIAL_LINKS.filter((link) => link.id !== "email"),
  ...PROFILE_LINKS,
];

export const Contact = () => (
  <Section
    id="contact"
    eyebrow="05 · Contact"
    title="Let's work together."
    lead="Have a role, a project, or just want to talk frontend? My inbox is always open."
  >
    <Reveal>
      <Card className="relative overflow-hidden p-8 text-center sm:p-12">
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[90px]"
        />
        <div className="relative">
          <p className="font-mono text-xs tracking-[0.3em] text-fg-subtle uppercase">
            Say hello
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-4 inline-block font-display text-2xl font-bold break-all text-fg transition-colors hover:text-accent sm:text-4xl"
          >
            {SITE.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={`mailto:${SITE.email}`}>
              <Mail className="size-4" aria-hidden />
              Email me
            </ButtonLink>
            {linkedin ? (
              <ButtonLink href={linkedin.href} variant="secondary">
                <LinkedinIcon className="size-4" aria-hidden />
                Connect on LinkedIn
              </ButtonLink>
            ) : null}
            <ButtonLink href={SITE.resume} variant="ghost" newTab>
              <FileDown className="size-4" aria-hidden />
              Résumé
            </ButtonLink>
          </div>
        </div>
      </Card>
    </Reveal>

    <div className="mt-12">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-fg-subtle uppercase">
          Find me on
        </p>
      </Reveal>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profiles.map(
          ({ id, label, href, handle, icon: Icon, brandColor }, index) => (
            <Reveal
              key={id}
              as="li"
              delay={Math.min(index, 6) * 0.04}
              className="h-full"
            >
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ "--brand": brandColor } as CSSProperties}
                className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-surface/70 p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-fg-muted transition-colors group-hover:text-(color:--brand)">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-fg">
                    {label}
                  </span>
                  {handle ? (
                    <span className="block truncate text-xs text-fg-subtle">
                      {handle}
                    </span>
                  ) : null}
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-fg-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  aria-hidden
                />
              </a>
            </Reveal>
          )
        )}
      </ul>
    </div>
  </Section>
);
