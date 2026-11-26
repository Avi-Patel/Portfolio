import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { ButtonLink, Container } from "@/components/ui";
import { NAV_LINKS } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export const Navbar = () => {
  const scrolled = useScrolled(12);
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpointChange = () => {
      if (desktop.matches) {
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        solid
          ? "border-line bg-canvas/75 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6 sm:h-18">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-white/[0.03] p-1">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = active === id;

              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={clsx(
                      "relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-canvas" : "text-fg-muted hover:text-fg"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    ) : null}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <SocialLinks />
          <ButtonLink
            href={SITE.resume}
            variant="secondary"
            className="px-4 py-2 text-xs"
            newTab
          >
            Résumé
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white/5 text-fg transition-colors hover:border-line-strong md:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden />
          ) : (
            <Menu className="size-5" aria-hidden />
          )}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line md:hidden"
          >
            <Container className="flex flex-col gap-2 py-4">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {NAV_LINKS.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={close}
                        aria-current={active === id ? "location" : undefined}
                        className={clsx(
                          "block rounded-xl px-3 py-2.5 text-base font-medium transition-colors",
                          active === id
                            ? "bg-accent-soft text-accent"
                            : "text-fg-muted hover:bg-white/5 hover:text-fg"
                        )}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-2 flex items-center justify-between border-t border-line pt-4">
                <SocialLinks />
                <ButtonLink
                  href={SITE.resume}
                  className="px-4 py-2 text-xs"
                  newTab
                >
                  Résumé
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
