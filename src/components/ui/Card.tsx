import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import clsx from "clsx";

type CardProps<T extends ElementType> = {
  as?: T;
  /** Adds a lift and accent border on hover. */
  interactive?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export const Card = <T extends ElementType = "div">({
  as,
  interactive = false,
  className,
  children,
  ...rest
}: CardProps<T>) => {
  const Tag = as ?? "div";

  return (
    <Tag
      className={clsx(
        "rounded-2xl border border-line bg-surface/70 shadow-card backdrop-blur-sm",
        interactive &&
          "transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
};
