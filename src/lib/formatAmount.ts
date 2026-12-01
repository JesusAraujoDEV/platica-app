// ponytail: es-VE grouping ("1.234,56") hand-rolled; avoids Hermes Intl variance across Android builds.
export function formatNumber(value: number): string {
  const [whole, decimals] = Math.abs(value).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}${grouped},${decimals}`;
}

const SYMBOLS: Record<string, string> = { USD: "$", VES: "Bs", EUR: "€", USDT: "₮" };

export function currencyLabel(currency: string): string {
  return SYMBOLS[currency] ?? currency;
}

/** Amount in its own currency, e.g. "Bs 80.000,00" or "$ 20,00". */
export function formatAmount(value: number, currency: string): string {
  return `${currencyLabel(currency)} ${formatNumber(value)}`;
}
