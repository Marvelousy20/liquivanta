const RULES: Array<{ category: string; pattern: RegExp }> = [
  { category: "Payroll", pattern: /payroll|salary|wage|staff/i },
  { category: "Rent", pattern: /rent|lease|landlord/i },
  { category: "Software", pattern: /software|saas|subscription|adobe|google|microsoft|slack/i },
  { category: "Tax", pattern: /tax|vat|irs|hmrc|revenue/i },
  { category: "Utilities", pattern: /electric|utility|water|gas|internet|broadband/i },
  { category: "Professional fees", pattern: /legal|accountan|consult|advisor/i },
  { category: "Sales receipts", pattern: /invoice|client|customer|sale|stripe|payout/i },
  { category: "Transfer", pattern: /transfer|internal|sweep/i },
  { category: "Loan", pattern: /loan|repayment|interest/i },
  { category: "Marketing", pattern: /ads|advert|marketing|campaign/i },
];

export const recordCategories = [
  "Sales receipts",
  "Payroll",
  "Rent",
  "Software",
  "Tax",
  "Utilities",
  "Professional fees",
  "Marketing",
  "Loan",
  "Transfer",
  "Uncategorised",
] as const;

export function suggestCategory(text: string) {
  const match = RULES.find((rule) => rule.pattern.test(text));
  return match?.category ?? "Uncategorised";
}

export function isLikelyDuplicate(
  candidate: { date: string; amount: number; reference: string; counterparty: string },
  existing: Array<{ date: string; amount: number; reference: string; counterparty: string }>,
) {
  return existing.some((item) => {
    const sameMoney = item.date === candidate.date && Math.abs(item.amount - candidate.amount) < 0.001;
    const sameRef = candidate.reference && item.reference && item.reference === candidate.reference;
    const sameParty =
      candidate.counterparty &&
      item.counterparty &&
      item.counterparty.toLowerCase() === candidate.counterparty.toLowerCase();
    return sameMoney && (sameRef || sameParty);
  });
}
