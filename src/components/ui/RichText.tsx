import { Fragment } from "react";

/** Renders a paragraph where `**text**` segments are highlighted in the accent colour. */
export const RichText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const parts = text.split("**");

  return (
    <p className={className}>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="font-semibold text-accent">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </p>
  );
};
