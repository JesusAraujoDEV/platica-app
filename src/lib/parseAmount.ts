/**
 * Parses what a Venezuelan user types: "80.000", "80000", "20,5", "1.234,56", "20.5".
 * Comma is the decimal mark when present; a lone dot followed by exactly 3 digits is a thousands mark.
 * Returns NaN when nothing numeric is left.
 */
export function parseAmount(raw: string): number {
  const s = raw.replace(/\s/g, "");
  if (!s) return Number.NaN;
  if (s.includes(",")) return Number(s.replace(/\./g, "").replace(",", "."));
  const dots = s.split(".").length - 1;
  // ponytail: "20.500" reads as twenty thousand five hundred (VE habit), not 20.5.
  if (dots > 1 || /^\d{1,3}\.\d{3}$/.test(s)) return Number(s.replace(/\./g, ""));
  return Number(s);
}
