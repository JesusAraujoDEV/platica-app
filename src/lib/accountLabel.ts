/** "Efectivo · USD", or just "Efectivo" when the detail is empty (no dangling separator). */
export function accountLabel(name: string, detail: string): string {
  return detail ? `${name} · ${detail}` : name;
}
