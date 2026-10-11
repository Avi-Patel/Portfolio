import type { ReactNode } from "react";
import clsx from "clsx";

type PillProps = {
  children: ReactNode;
  active?: boolean;
  size?: "sm" | "md";
  /** When provided the pill renders as a toggle button. */
  onClick?: () => void;
  className?: string;
};

export const Pill = ({
  children,
  active = false,
  size = "md",
  onClick,
  className,
}: PillProps) => {
  const classes = clsx(
    "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap transition-colors duration-200",
    size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
    active
      ? "border-accent bg-accent-soft text-accent"
      : "border-line-strong bg-white/[0.03] text-fg-muted",
    onClick && !active && "cursor-pointer hover:border-accent/60 hover:text-fg",
    onClick && active && "cursor-pointer hover:bg-accent/20",
    className
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={classes}
      >
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
};
