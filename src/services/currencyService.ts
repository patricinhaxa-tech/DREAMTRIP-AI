import type { CurrencyCode } from "@/src/types/travel";

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; label: string; rateFromUsd: number }
> = {
  USD: { symbol: "$", label: "USD ($)", rateFromUsd: 1 },
  EUR: { symbol: "€", label: "EUR (€)", rateFromUsd: 0.92 },
  GBP: { symbol: "£", label: "GBP (£)", rateFromUsd: 0.79 },
  AED: { symbol: "AED ", label: "AED (د.إ)", rateFromUsd: 3.67 },
  JPY: { symbol: "¥", label: "JPY (¥)", rateFromUsd: 152 },
  CAD: { symbol: "CA$", label: "CAD ($)", rateFromUsd: 1.38 },
  AUD: { symbol: "A$", label: "AUD ($)", rateFromUsd: 1.53 },
};

export const CURRENCY_CODES: CurrencyCode[] = [
  "USD",
  "EUR",
  "GBP",
  "AED",
  "JPY",
  "CAD",
  "AUD",
];

/**
 * Approximate reference currency conversion for planning views.
 * Swap this adapter for a live FX API endpoint in production.
 */
export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode
): number {
  if (from === to) return Math.round(amount);
  const usd = amount / CURRENCY_META[from].rateFromUsd;
  const converted = usd * CURRENCY_META[to].rateFromUsd;
  return to === "JPY" ? Math.round(converted / 100) * 100 : Math.round(converted);
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency] || CURRENCY_META.USD;
  const rounded = Math.round(amount);
  return `${meta.symbol}${rounded.toLocaleString("en-US")}`;
}
