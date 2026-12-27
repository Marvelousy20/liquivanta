export function formatCurrency(
  amount: number,
  currency: string,
  options?: { compact?: boolean; signed?: boolean },
) {
  const formatter = new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    notation: options?.compact ? "compact" : "standard",
    maximumFractionDigits: options?.compact ? 1 : 2,
    minimumFractionDigits: options?.compact ? 0 : 2,
  });

  const formatted = formatter.format(Math.abs(amount));
  if (options?.signed) {
    if (amount > 0) return `+${formatted}`;
    if (amount < 0) return `−${formatted}`;
  }
  if (amount < 0) return `−${formatted}`;
  return formatted;
}

export function formatDate(isoDate: string, options?: Intl.DateTimeFormatOptions) {
  const date = parseISODate(isoDate);
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
    ...options,
  }).format(date);
}

export function formatShortDate(isoDate: string) {
  return formatDate(isoDate, { day: "numeric", month: "short", year: undefined });
}

export function parseISODate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
}

export function toISODate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(isoDate: string, days: number) {
  const date = parseISODate(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return toISODate(date);
}

export function addMonths(isoDate: string, months: number) {
  const date = parseISODate(isoDate);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return toISODate(date);
}

export function compareISODates(a: string, b: string) {
  return a.localeCompare(b);
}

export function daysBetween(start: string, end: string) {
  const ms = parseISODate(end).getTime() - parseISODate(start).getTime();
  return Math.round(ms / 86_400_000);
}

export function isValidISODate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = parseISODate(value);
  return toISODate(date) === value;
}

export function todayISO() {
  const now = new Date();
  return toISODate(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export const supportedCurrencies = [
  "USD",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
  "NGN",
  "ZAR",
  "KES",
  "INR",
  "SGD",
  "AED",
  "JPY",
  "CHF",
  "NZD",
  "BRL",
  "MXN",
] as const;
