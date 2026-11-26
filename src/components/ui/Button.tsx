import type { ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-canvas shadow-glow hover:-translate-y-0.5 hover:bg-accent-deep",
  secondary:
    "border border-line-strong bg-white/5 text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:bg-white/10",
  ghost: "text-fg-muted hover:text-fg",
};

const isExternalHref = (href: string) => /^(https?:|mailto:)/.test(href);

/** Anchor styled as a button. External links open in a new tab; mailto and hash links do not. */
export const ButtonLink = ({
  href,
  variant = "primary",
  className,
  children,
  newTab: forceNewTab = false,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  newTab?: boolean;
}) => {
  const external = isExternalHref(href);
  const newTab = forceNewTab || (external && !href.startsWith("mailto:"));

  return (
    <a
      href={href}
      className={clsx(BASE, VARIANTS[variant], className)}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
};
