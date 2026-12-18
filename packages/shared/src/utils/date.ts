export function formatDate(date: string | Date, locale = "en"): string {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(date: string | Date, locale = "en"): string {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

/** Parse YYYY-MM-DD as UTC noon so locale formatting never shifts the calendar day. */
function toChartDate(date: string | Date): Date {
  if (date instanceof Date) return date;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (m) {
    return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0));
  }
  return new Date(date);
}

/**
 * Unambiguous chart label: "30 Aug 2024" / "30 ago 2024".
 * Avoids MM/DD vs DD/MM confusion on tap tooltips.
 */
export function formatDateChart(date: string | Date, locale = "en"): string {
  return toChartDate(date).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ageFromDOB(dob: string): number {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export function daysBetween(a: string | Date, b: string | Date): number {
  return Math.abs(
    Math.floor(
      (new Date(b).getTime() - new Date(a).getTime()) / (1000 * 60 * 60 * 24)
    )
  );
}
