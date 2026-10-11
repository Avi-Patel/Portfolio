import { SITE } from "@/constants/site";

/** "AP" monogram. The tilted letters straighten on hover. */
export const Logo = () => (
  <a
    href="#top"
    aria-label={`${SITE.name} — back to top`}
    className="group inline-flex h-11 w-12 items-center justify-center rounded-xl border border-line bg-white/5 font-display text-xl font-bold text-accent shadow-[0_0_24px_rgb(251_191_36/0.12)] transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_32px_rgb(251_191_36/0.3)]"
  >
    <span className="-mr-0.5 inline-block rotate-[-30deg] transition-transform duration-300 group-hover:rotate-0">
      A
    </span>
    <span className="mt-0.5 inline-block rotate-[35deg] transition-transform duration-300 group-hover:rotate-0">
      P
    </span>
  </a>
);
