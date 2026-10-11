import type { ReactNode } from "react";
import clsx from "clsx";

import { Container } from "./Container";
import { Reveal } from "./Reveal";

export const Section = ({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={clsx("scroll-mt-24 py-20 sm:py-28", className)}
  >
    <Container>
      <Reveal>
        <p className="font-mono text-xs font-medium tracking-[0.3em] text-accent uppercase">
          {eyebrow}
        </p>
        <h2
          id={`${id}-heading`}
          className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-fg sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
        {lead ? (
          <p className="mt-4 max-w-2xl text-base text-pretty text-fg-muted sm:text-lg">
            {lead}
          </p>
        ) : null}
      </Reveal>
      <div className="mt-12 sm:mt-14">{children}</div>
    </Container>
  </section>
);
