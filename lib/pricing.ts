export type PlanId = "starter" | "growth" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  summary: string;
  intendedFor: string;
  highlights: string[];
  cta: string;
};

/**
 * Proposed commercial defaults are held here for owner approval.
 * Public pages must not publish rates until `ratesApproved` is true.
 */
export const pricingConfig = {
  ratesApproved: false,
  currency: "USD",
  proposedRates: {
    starter: { amount: 29, interval: "month" as const },
    growth: { amount: 79, interval: "month" as const },
    enterprise: { amount: null, interval: "custom" as const },
  },
  plans: [
    {
      id: "starter",
      name: "Starter",
      summary: "Core cash flow forecasting for a single business.",
      intendedFor: "Owner-operated businesses that need a clearer view of upcoming cash.",
      highlights: [
        "Upload financial records and map columns",
        "30, 60 and 90-day cash forecasts",
        "Liquidity risk markers and assumptions",
        "Exportable forecast reports",
      ],
      cta: "Enquire about Starter",
    },
    {
      id: "growth",
      name: "Growth",
      summary: "Scenario comparison and deeper cash intelligence for growing teams.",
      intendedFor: "Finance managers and growing businesses comparing decisions before they commit cash.",
      highlights: [
        "The Starter forecasting workflow",
        "Scenario comparison against a baseline forecast",
        "Prioritised liquidity insights",
        "Shared workspace access for additional users",
      ],
      cta: "Enquire about Growth",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      summary: "Scoped requirements for organisations with more complex reporting needs.",
      intendedFor: "Businesses that need a tailored rollout, controls or reporting structure.",
      highlights: [
        "Requirements scoped with the Liquivanta team",
        "Support for configurable currencies and reporting periods",
        "Implementation planning for record sources",
        "Commercial terms agreed before onboarding",
      ],
      cta: "Enquire about Enterprise",
    },
  ] satisfies Plan[],
} as const;

export function getPublishedRate(planId: PlanId) {
  if (!pricingConfig.ratesApproved) {
    return null;
  }
  return pricingConfig.proposedRates[planId];
}
