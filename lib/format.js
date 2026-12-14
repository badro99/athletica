import { site } from "@/data/config";

// Format a number as Moroccan Dirham, e.g. 1450 -> "1 450 MAD".
export function formatPrice(amount, { currency = site.currency } = {}) {
  const n = Math.round(Number(amount) || 0);
  const grouped = n.toLocaleString("fr-FR"); // space thousands separator
  return `${grouped} ${currency}`;
}

// Percentage off, e.g. (449, 549) -> 18
export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
