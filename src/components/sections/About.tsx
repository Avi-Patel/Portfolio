import { Card, Reveal, RichText, Section } from "@/components/ui";
import { AT_A_GLANCE, INTRO_PARAGRAPHS } from "@/constants/profile";

export const About = () => (
  <Section
    id="about"
    eyebrow="01 · About me"
    title="Quick Intro"
    lead="Who I am, what I build, and what keeps me curious outside of work."
  >
    <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
      <div className="space-y-6 lg:col-span-3">
        {INTRO_PARAGRAPHS.map((paragraph, index) => (
          <Reveal key={paragraph} delay={index * 0.08}>
            <RichText
              text={paragraph}
              className="text-lg leading-relaxed text-pretty text-fg-muted sm:text-xl"
            />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15} className="lg:col-span-2">
        <Card className="p-6 sm:p-7">
          <p className="font-mono text-xs tracking-[0.25em] text-fg-subtle uppercase">
            At a glance
          </p>
          <dl className="mt-5 divide-y divide-line">
            {AT_A_GLANCE.map(({ label, value, href, icon: Icon }) => (
              <div
                key={label}
                className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs text-fg-subtle">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-fg">
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="break-all transition-colors hover:text-accent"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Card>
      </Reveal>
    </div>
  </Section>
);
