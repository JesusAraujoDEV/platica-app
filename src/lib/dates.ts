// Local-calendar date helpers. toISOString() is UTC, which in Venezuela (UTC-4)
// flips to "tomorrow" after 8pm — always build YYYY-MM-DD from local parts.

const pad = (n: number) => String(n).padStart(2, "0");

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function today(): string {
  return toIsoDate(new Date());
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(parseIsoDate(value).getTime());
}

export function addDays(iso: string, days: number): string {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + days);
  return toIsoDate(d);
}

/** "lunes, 30 de noviembre" style label in the given language. */
export function longDate(iso: string, lang: string): string {
  return parseIsoDate(iso).toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });
}

/** "30 nov" style label. */
export function shortDate(iso: string, lang: string): string {
  return parseIsoDate(iso).toLocaleDateString(lang, { day: "numeric", month: "short" });
}
