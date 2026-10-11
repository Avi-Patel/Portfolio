const YEAR_IN_MS = 1000 * 3600 * 24 * 365.25;

const yearsSince = (date: string): number =>
  (Date.now() - new Date(date).getTime()) / YEAR_IN_MS;

/** Years since `date`, rounded to the nearest half year (e.g. 2.5). */
export const getYears = (date: string): number => {
  const years = yearsSince(date);

  if (years < 0.5) {
    return Math.round(years * 10) / 10;
  }

  return Math.round(years * 2) / 2;
};

/** Completed years since `date` — the number to pair with a "+" (e.g. "5+ years"). */
export const getWholeYears = (date: string): number =>
  Math.max(0, Math.floor(yearsSince(date)));

/** Human-readable duration since `date`, e.g. "8 months" or "1.5 years". */
export const getDurationString = (date: string): string => {
  const years = getYears(date);

  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12));
    return `${months} ${months === 1 ? "month" : "months"}`;
  }

  return `${years} ${years === 1 ? "year" : "years"}`;
};
