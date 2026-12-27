export type CashDirection = "inflow" | "outflow" | "transfer";

export type RecordSource =
  | "bank"
  | "invoice"
  | "expense"
  | "obligation"
  | "manual"
  | "example";

export type PaymentStatus = "expected" | "overdue" | "paid" | "cancelled";

export type RecurringCadence = "weekly" | "fortnightly" | "monthly" | "quarterly" | "yearly";

export type BusinessProfile = {
  name: string;
  currency: string;
  openingBalance: number;
  asOfDate: string;
};

export type CashRecord = {
  id: string;
  date: string;
  amount: number;
  currency: string;
  direction: CashDirection;
  category: string;
  counterparty: string;
  reference: string;
  source: RecordSource;
  notes?: string;
};

export type ExpectedItem = {
  id: string;
  kind: "receivable" | "obligation";
  counterparty: string;
  reference: string;
  amount: number;
  currency: string;
  dueDate: string;
  expectedSettlementDate: string;
  paymentStatus: PaymentStatus;
  category: string;
  source: RecordSource;
};

export type RecurringItem = {
  id: string;
  name: string;
  amount: number;
  currency: string;
  direction: Exclude<CashDirection, "transfer">;
  cadence: RecurringCadence;
  nextDate: string;
  endDate?: string;
  category: string;
};

export type ForecastAssumptions = {
  collectionDelayDays: number;
  outlook: "base" | "optimistic" | "conservative";
};

export type ScenarioAssumptions = {
  name: string;
  collectionDelayDays: number;
  additionalPayroll: number;
  payrollDate: string;
  oneOffPurchase: number;
  purchaseDate: string;
  expenseReductionPercent: number;
  additionalFunding: number;
  fundingDate: string;
};

export type SavedScenario = ScenarioAssumptions & {
  id: string;
  createdAt: string;
};

export type WorkspaceData = {
  profile: BusinessProfile | null;
  records: CashRecord[];
  expectedItems: ExpectedItem[];
  recurringItems: RecurringItem[];
  assumptions: ForecastAssumptions;
  scenarios: SavedScenario[];
  usingExampleData: boolean;
  insightReviews: Record<string, "accepted" | "dismissed">;
};

export type ForecastPoint = {
  date: string;
  inflow: number;
  outflow: number;
  net: number;
  balance: number;
  kind: "actual" | "projected";
};

export type ForecastResult = {
  currency: string;
  asOfDate: string;
  horizonDays: 30 | 60 | 90;
  aggregation: "daily" | "weekly";
  openingBalance: number;
  closingBalance: number;
  lowestBalance: number;
  lowestBalanceDate: string;
  shortfallDate: string | null;
  points: ForecastPoint[];
  warnings: string[];
  assumptions: ForecastAssumptions;
};

export type InsightSeverity = "high" | "medium" | "low";

export type Insight = {
  id: string;
  severity: InsightSeverity;
  title: string;
  explanation: string;
  evidence: string;
  href: string;
  source: "calculated" | "ai";
};

export type ColumnMapping = {
  date: string;
  amount: string;
  currency?: string;
  direction?: string;
  category?: string;
  counterparty?: string;
  reference?: string;
  dueDate?: string;
  paymentStatus?: string;
  expectedSettlementDate?: string;
};

export type ParsedTable = {
  headers: string[];
  rows: string[][];
  fileName: string;
};
