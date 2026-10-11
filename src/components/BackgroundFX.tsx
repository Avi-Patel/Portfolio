/** Fixed, non-interactive backdrop: dot grid, soft colour glows and film grain. */
export const BackgroundFX = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <div className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />
    <div className="absolute -top-48 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />
    <div className="absolute top-[38%] -left-48 h-[30rem] w-[30rem] rounded-full bg-violet-glow/10 blur-[130px]" />
    <div className="absolute -right-48 bottom-[8%] h-[30rem] w-[30rem] rounded-full bg-accent/8 blur-[130px]" />
    <div className="absolute inset-0 bg-noise opacity-[0.035]" />
  </div>
);
