"use client";

import { useMemo, useState } from "react";
import { buildForecast } from "@/lib/forecast/engine";
import { buildCalculatedInsights } from "@/lib/forecast/insights";
import { useWorkspace } from "@/lib/workspace/store";
import type { ScenarioAssumptions } from "@/lib/types";

export function useForecast(scenario?: ScenarioAssumptions | null) {
  const { data } = useWorkspace();
  const [horizonDays, setHorizonDays] = useState<30 | 60 | 90>(90);
  const [aggregation, setAggregation] = useState<"daily" | "weekly">("weekly");

  const forecast = useMemo(() => {
    if (!data.profile) return null;
    return buildForecast({
      profile: data.profile,
      records: data.records,
      expectedItems: data.expectedItems,
      recurringItems: data.recurringItems,
      assumptions: data.assumptions,
      horizonDays,
      aggregation,
      scenario,
    });
  }, [aggregation, data, horizonDays, scenario]);

  const insights = useMemo(() => {
    if (!data.profile || !forecast) return [];
    return buildCalculatedInsights({
      profile: data.profile,
      expectedItems: data.expectedItems,
      recurringItems: data.recurringItems,
      forecast,
    });
  }, [data.expectedItems, data.profile, data.recurringItems, forecast]);

  return { forecast, insights, horizonDays, setHorizonDays, aggregation, setAggregation };
}
