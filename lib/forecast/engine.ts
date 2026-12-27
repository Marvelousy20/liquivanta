import { addDays, addMonths, compareISODates, daysBetween } from "@/lib/format";
import type {
  BusinessProfile,
  CashRecord,
  ExpectedItem,
  ForecastAssumptions,
  ForecastPoint,
  ForecastResult,
  RecurringItem,
  ScenarioAssumptions,
} from "@/lib/types";

type EngineInput = {
  profile: BusinessProfile;
  records: CashRecord[];
  expectedItems: ExpectedItem[];
  recurringItems: RecurringItem[];
  assumptions: ForecastAssumptions;
  horizonDays: 30 | 60 | 90;
  aggregation: "daily" | "weekly";
  scenario?: ScenarioAssumptions | null;
};

function outlookDelay(assumptions: ForecastAssumptions) {
  if (assumptions.outlook === "conservative") return assumptions.collectionDelayDays + 7;
  if (assumptions.outlook === "optimistic") return Math.max(0, assumptions.collectionDelayDays - 3);
  return assumptions.collectionDelayDays;
}

function expandRecurring(item: RecurringItem, start: string, end: string) {
  const dates: string[] = [];
  let cursor = item.nextDate;
  let guard = 0;

  while (compareISODates(cursor, start) < 0 && guard < 240) {
    cursor = nextCadenceDate(cursor, item.cadence);
    guard += 1;
  }

  while (compareISODates(cursor, end) <= 0 && guard < 480) {
    if (!item.endDate || compareISODates(cursor, item.endDate) <= 0) {
      dates.push(cursor);
    }
    cursor = nextCadenceDate(cursor, item.cadence);
    guard += 1;
  }

  return dates;
}

function nextCadenceDate(date: string, cadence: RecurringItem["cadence"]) {
  if (cadence === "weekly") return addDays(date, 7);
  if (cadence === "fortnightly") return addDays(date, 14);
  if (cadence === "monthly") return addMonths(date, 1);
  if (cadence === "quarterly") return addMonths(date, 3);
  return addMonths(date, 12);
}

function applyScenarioToOutflow(amount: number, category: string, scenario?: ScenarioAssumptions | null) {
  if (!scenario) return amount;
  const reducible = !/payroll|rent|tax|loan/i.test(category);
  if (!reducible || scenario.expenseReductionPercent <= 0) return amount;
  return amount * (1 - scenario.expenseReductionPercent / 100);
}

export function collectWarnings(input: Omit<EngineInput, "horizonDays" | "aggregation">) {
  const warnings: string[] = [];
  const { profile, records, expectedItems, recurringItems } = input;

  if (!profile.name.trim()) warnings.push("Add a business name before relying on this forecast.");
  if (!Number.isFinite(profile.openingBalance)) {
    warnings.push("Opening cash balance is missing, so projected balances cannot be calculated.");
  }
  if (!profile.asOfDate) warnings.push("An as-of date is required to anchor the forecast.");

  const currencies = new Set<string>([
    profile.currency,
    ...records.map((record) => record.currency),
    ...expectedItems.map((item) => item.currency),
    ...recurringItems.map((item) => item.currency),
  ]);
  if (currencies.size > 1) {
    warnings.push(
      `Records use more than one currency (${[...currencies].join(", ")}). Liquivanta does not combine currencies in a single forecast.`,
    );
  }

  if (records.length === 0 && expectedItems.length === 0 && recurringItems.length === 0) {
    warnings.push("No financial records, expected receipts or obligations have been added yet.");
  }

  const unpaidWithoutDate = expectedItems.filter(
    (item) => item.paymentStatus !== "paid" && item.paymentStatus !== "cancelled" && !item.expectedSettlementDate,
  );
  if (unpaidWithoutDate.length > 0) {
    warnings.push(
      `${unpaidWithoutDate.length} expected item${unpaidWithoutDate.length === 1 ? "" : "s"} ${unpaidWithoutDate.length === 1 ? "is" : "are"} missing an expected settlement date.`,
    );
  }

  return warnings;
}

export function buildForecast(input: EngineInput): ForecastResult {
  const warnings = collectWarnings(input);
  const { profile, horizonDays, aggregation, assumptions } = input;
  const delay = outlookDelay(assumptions) + (input.scenario?.collectionDelayDays ?? 0);
  const start = addDays(profile.asOfDate, 1);
  const end = addDays(profile.asOfDate, horizonDays);

  const daily = new Map<string, { inflow: number; outflow: number }>();
  for (let i = 0; i < horizonDays; i += 1) {
    daily.set(addDays(start, i), { inflow: 0, outflow: 0 });
  }

  const mixedCurrency = warnings.some((warning) => warning.includes("more than one currency"));
  const missingBalance = !Number.isFinite(profile.openingBalance);

  if (!mixedCurrency && !missingBalance) {
    for (const item of input.expectedItems) {
      if (item.paymentStatus === "paid" || item.paymentStatus === "cancelled") continue;
      if (item.currency !== profile.currency) continue;
      const settlement = item.kind === "receivable"
        ? addDays(item.expectedSettlementDate || item.dueDate, delay)
        : item.expectedSettlementDate || item.dueDate;
      if (compareISODates(settlement, start) < 0 || compareISODates(settlement, end) > 0) continue;
      const bucket = daily.get(settlement);
      if (!bucket) continue;
      if (item.kind === "receivable") bucket.inflow += item.amount;
      else bucket.outflow += applyScenarioToOutflow(item.amount, item.category, input.scenario);
    }

    for (const item of input.recurringItems) {
      if (item.currency !== profile.currency) continue;
      for (const date of expandRecurring(item, start, end)) {
        const bucket = daily.get(date);
        if (!bucket) continue;
        if (item.direction === "inflow") bucket.inflow += item.amount;
        else bucket.outflow += applyScenarioToOutflow(item.amount, item.category, input.scenario);
      }
    }

    if (input.scenario) {
      const scenario = input.scenario;
      if (scenario.additionalPayroll > 0 && daily.has(scenario.payrollDate)) {
        daily.get(scenario.payrollDate)!.outflow += scenario.additionalPayroll;
      }
      if (scenario.oneOffPurchase > 0 && daily.has(scenario.purchaseDate)) {
        daily.get(scenario.purchaseDate)!.outflow += scenario.oneOffPurchase;
      }
      if (scenario.additionalFunding > 0 && daily.has(scenario.fundingDate)) {
        daily.get(scenario.fundingDate)!.inflow += scenario.additionalFunding;
      }
    }
  }

  const dailyPoints: ForecastPoint[] = [];
  let balance = missingBalance || mixedCurrency ? Number.NaN : profile.openingBalance;
  let lowestBalance = balance;
  let lowestBalanceDate = profile.asOfDate;
  let shortfallDate: string | null = Number.isFinite(balance) && balance < 0 ? profile.asOfDate : null;

  for (const [date, movement] of daily) {
    const net = movement.inflow - movement.outflow;
    if (Number.isFinite(balance)) {
      balance += net;
      if (balance < lowestBalance) {
        lowestBalance = balance;
        lowestBalanceDate = date;
      }
      if (shortfallDate === null && balance < 0) shortfallDate = date;
    }
    dailyPoints.push({
      date,
      inflow: movement.inflow,
      outflow: movement.outflow,
      net,
      balance,
      kind: "projected",
    });
  }

  const points = aggregation === "weekly" ? aggregateWeekly(dailyPoints, profile.asOfDate, profile.openingBalance) : dailyPoints;
  const closingBalance = dailyPoints.at(-1)?.balance ?? profile.openingBalance;

  return {
    currency: profile.currency,
    asOfDate: profile.asOfDate,
    horizonDays,
    aggregation,
    openingBalance: profile.openingBalance,
    closingBalance,
    lowestBalance,
    lowestBalanceDate,
    shortfallDate,
    points,
    warnings,
    assumptions,
  };
}

function aggregateWeekly(points: ForecastPoint[], asOfDate: string, openingBalance: number) {
  const weeks: ForecastPoint[] = [];
  for (let i = 0; i < points.length; i += 7) {
    const slice = points.slice(i, i + 7);
    const last = slice.at(-1);
    if (!last) continue;
    weeks.push({
      date: last.date,
      inflow: slice.reduce((sum, point) => sum + point.inflow, 0),
      outflow: slice.reduce((sum, point) => sum + point.outflow, 0),
      net: slice.reduce((sum, point) => sum + point.net, 0),
      balance: last.balance,
      kind: "projected",
    });
  }

  if (weeks.length === 0) {
    return [
      {
        date: asOfDate,
        inflow: 0,
        outflow: 0,
        net: 0,
        balance: openingBalance,
        kind: "projected" as const,
      },
    ];
  }

  return weeks;
}

export function actualBalanceSeries(profile: BusinessProfile, records: CashRecord[]) {
  const relevant = records
    .filter((record) => record.currency === profile.currency && record.direction !== "transfer")
    .filter((record) => compareISODates(record.date, profile.asOfDate) <= 0)
    .sort((a, b) => compareISODates(a.date, b.date));

  return relevant;
}

export function horizonLabel(days: number) {
  return `${days}-day`;
}

export function coverageDays(asOfDate: string, records: CashRecord[]) {
  if (records.length === 0) return 0;
  const dates = records.map((record) => record.date).sort();
  return Math.max(0, daysBetween(dates[0], asOfDate));
}
