/** Prices are always shown in Algerian dinar (DZD). */
export function formatPrice(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} DZD`;
}
