import type { ReactNode } from "react";
import clsx from "clsx";

export const Container = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={clsx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
    {children}
  </div>
);
