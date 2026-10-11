import { ArrowUp } from "lucide-react";

import { SocialLinks } from "@/components/SocialLinks";
import { Container } from "@/components/ui";
import { SITE } from "@/constants/site";

export const Footer = () => (
  <footer className="border-t border-line py-10">
    <Container className="flex flex-col items-center justify-between gap-6 text-sm text-fg-subtle sm:flex-row">
      <p>
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
        {SITE.name}. Built with Next.js &amp; Tailwind CSS.
      </p>
      <div className="flex items-center gap-4">
        <SocialLinks />
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
        >
          Back to top <ArrowUp className="size-3.5" aria-hidden />
        </a>
      </div>
    </Container>
  </footer>
);
