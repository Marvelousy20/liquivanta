import { compareISODates, formatCurrency, formatDate } from "@/lib/format";
import type {
  BusinessProfile,
  ExpectedItem,
  ForecastResult,
  Insight,
  RecurringItem,
} from "@/lib/types";

export function buildCalculatedInsights(input: {
  profile: BusinessProfile;
  expectedItems: ExpectedItem[];
  recurringItems: RecurringItem[];
  forecast: ForecastResult;
}): Insight[] {
  const insights: Insight[] = [];
  const { profile, expectedItems, forecast } = input;

  if (forecast.warnings.length > 0) {
    insights.push({
      id: "missing-inputs",
      severity: "high",
      title: "Forecast inputs need attention",
      explanation:
        "Some required inputs are missing or inconsistent. Review the warnings before using projected balances for planning.",
      evidence: forecast.warnings.join(" "),
      href: "/workspace/forecasts",
      source: "calculated",
    });
  }

  if (forecast.shortfallDate) {
    insights.push({
      id: "projected-shortfall",
      severity: "high",
      title: "Projected cash shortfall",
      explanation: `On the current assumptions, the projected balance falls below zero on ${formatDate(forecast.shortfallDate)}. This is an informational estimate, not a guarantee.`,
      evidence: `Lowest projected balance ${formatCurrency(forecast.lowestBalance, profile.currency)} on ${formatDate(forecast.lowestBalanceDate)}.`,
      href: "/workspace/forecasts",
      source: "calculated",
    });
  } else if (Number.isFinite(forecast.lowestBalance) && forecast.lowestBalance < profile.openingBalance * 0.2) {
    insights.push({
      id: "thin-buffer",
      severity: "medium",
      title: "Cash buffer becomes thin",
      explanation:
        "The lowest projected balance stays positive but falls well below the opening cash position. Review upcoming obligations before committing additional spend.",
      evidence: `Lowest projected balance ${formatCurrency(forecast.lowestBalance, profile.currency)} on ${formatDate(forecast.lowestBalanceDate)}.`,
      href: "/workspace/forecasts",
      source: "calculated",
    });
  }

  const overdue = expectedItems.filter(
    (item) =>
      item.kind === "receivable" &&
      item.paymentStatus !== "paid" &&
      item.paymentStatus !== "cancelled" &&
      (item.paymentStatus === "overdue" || compareISODates(item.dueDate, profile.asOfDate) < 0),
  );

  if (overdue.length > 0) {
    const total = overdue.reduce((sum, item) => sum + item.amount, 0);
    insights.push({
      id: "overdue-receivables",
      severity: "high",
      title: "Overdue receivables may delay cash",
      explanation:
        "Unpaid invoices past their due date can push expected inflows later than planned. Confirm expected settlement dates before treating them as near-term cash.",
      evidence: `${overdue.length} overdue receivable${overdue.length === 1 ? "" : "s"} totalling ${formatCurrency(total, profile.currency)}.`,
      href: "/workspace/records",
      source: "calculated",
    });
  }

  const nearObligations = expectedItems.filter(
    (item) =>
      item.kind === "obligation" &&
      item.paymentStatus !== "paid" &&
      item.paymentStatus !== "cancelled" &&
      compareISODates(item.expectedSettlementDate || item.dueDate, profile.asOfDate) >= 0,
  );
  const nextFourteen = nearObligations.filter((item) => {
    const date = item.expectedSettlementDate || item.dueDate;
    return compareISODates(date, profile.asOfDate) >= 0;
  });

  if (nextFourteen.length > 0) {
    const total = nextFourteen.reduce((sum, item) => sum + item.amount, 0);
    insights.push({
      id: "upcoming-obligations",
      severity: "medium",
      title: "Upcoming obligations are visible in the forecast",
      explanation:
        "Expected payments are included as cash outflows on their settlement dates. Check that amounts and dates still match current commitments.",
      evidence: `${nextFourteen.length} open obligation${nextFourteen.length === 1 ? "" : "s"} totalling ${formatCurrency(total, profile.currency)}.`,
      href: "/workspace/records",
      source: "calculated",
    });
  }

  const outflowTotal = forecast.points.reduce((sum, point) => sum + point.outflow, 0);
  const inflowTotal = forecast.points.reduce((sum, point) => sum + point.inflow, 0);
  if (outflowTotal > inflowTotal && inflowTotal >= 0) {
    insights.push({
      id: "net-outflow",
      severity: "medium",
      title: "Expected outflows exceed expected inflows",
      explanation:
        "Across the selected horizon, planned cash leaving the business is higher than expected receipts. The forecast uses opening cash to absorb the difference.",
      evidence: `Expected inflows ${formatCurrency(inflowTotal, profile.currency)}; expected outflows ${formatCurrency(outflowTotal, profile.currency)}.`,
      href: "/workspace/forecasts",
      source: "calculated",
    });
  }

  if (insights.length === 0) {
    insights.push({
      id: "stable-outlook",
      severity: "low",
      title: "No immediate shortfall on current assumptions",
      explanation:
        "The calculated forecast does not currently cross below zero. Continue reviewing settlement dates and recurring commitments as records change.",
      evidence: `Closing projected balance ${formatCurrency(forecast.closingBalance, profile.currency)}.`,
      href: "/workspace/forecasts",
      source: "calculated",
    });
  }

  return insights;
}
