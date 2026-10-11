import type { CSSProperties } from "react";
import clsx from "clsx";

import { SOCIAL_LINKS } from "@/constants/site";

/** Icon row for the primary social channels. Icons pick up their brand colour on hover. */
export const SocialLinks = ({ className }: { className?: string }) => (
  <ul className={clsx("flex items-center gap-1", className)}>
    {SOCIAL_LINKS.map(({ id, label, href, icon: Icon, brandColor }) => {
      const isMail = href.startsWith("mailto:");

      return (
        <li key={id}>
          <a
            href={href}
            target={isMail ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            style={{ "--brand": brandColor } as CSSProperties}
            className="group inline-flex size-10 items-center justify-center rounded-xl text-fg-muted transition-colors duration-200 hover:bg-white/5 hover:text-(color:--brand)"
          >
            <Icon
              aria-hidden
              className="size-[18px] transition-transform duration-200 group-hover:scale-110"
            />
          </a>
        </li>
      );
    })}
  </ul>
);
