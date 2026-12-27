"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { emptyWorkspace, exampleWorkspace } from "@/lib/example-data";
import type {
  BusinessProfile,
  CashRecord,
  ExpectedItem,
  ForecastAssumptions,
  RecurringItem,
  SavedScenario,
  WorkspaceData,
} from "@/lib/types";

const STORAGE_KEY = "liquivanta.session.workspace";

type WorkspaceContextValue = {
  data: WorkspaceData;
  ready: boolean;
  setProfile: (profile: BusinessProfile) => void;
  setAssumptions: (assumptions: ForecastAssumptions) => void;
  addRecords: (records: CashRecord[]) => void;
  updateRecord: (record: CashRecord) => void;
  addExpectedItems: (items: ExpectedItem[]) => void;
  updateExpectedItem: (item: ExpectedItem) => void;
  addRecurringItem: (item: RecurringItem) => void;
  saveScenario: (scenario: SavedScenario) => void;
  deleteScenario: (id: string) => void;
  reviewInsight: (id: string, decision: "accepted" | "dismissed") => void;
  loadExampleData: () => void;
  clearWorkspace: () => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

let memory = emptyWorkspace;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readSession(): WorkspaceData {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyWorkspace;
    return { ...emptyWorkspace, ...JSON.parse(raw) } as WorkspaceData;
  } catch {
    return emptyWorkspace;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  if (!hydrated && typeof window !== "undefined") {
    memory = readSession();
    hydrated = true;
  }
  return memory;
}

function getServerSnapshot() {
  return emptyWorkspace;
}

function getReadySnapshot() {
  return hydrated;
}

function getReadyServerSnapshot() {
  return false;
}

function write(next: WorkspaceData) {
  memory = next;
  hydrated = true;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = useSyncExternalStore(subscribe, getReadySnapshot, getReadyServerSnapshot);

  const update = useCallback((recipe: (current: WorkspaceData) => WorkspaceData) => {
    write(recipe(getSnapshot()));
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      data,
      ready,
      setProfile: (profile) => update((current) => ({ ...current, profile, usingExampleData: false })),
      setAssumptions: (assumptions) => update((current) => ({ ...current, assumptions })),
      addRecords: (records) => update((current) => ({ ...current, records: [...current.records, ...records] })),
      updateRecord: (record) =>
        update((current) => ({
          ...current,
          records: current.records.map((item) => (item.id === record.id ? record : item)),
        })),
      addExpectedItems: (items) =>
        update((current) => ({ ...current, expectedItems: [...current.expectedItems, ...items] })),
      updateExpectedItem: (item) =>
        update((current) => ({
          ...current,
          expectedItems: current.expectedItems.map((entry) => (entry.id === item.id ? item : entry)),
        })),
      addRecurringItem: (item) =>
        update((current) => ({ ...current, recurringItems: [...current.recurringItems, item] })),
      saveScenario: (scenario) =>
        update((current) => ({
          ...current,
          scenarios: [...current.scenarios.filter((item) => item.id !== scenario.id), scenario],
        })),
      deleteScenario: (id) =>
        update((current) => ({
          ...current,
          scenarios: current.scenarios.filter((item) => item.id !== id),
        })),
      reviewInsight: (id, decision) =>
        update((current) => ({
          ...current,
          insightReviews: { ...current.insightReviews, [id]: decision },
        })),
      loadExampleData: () => write(structuredClone(exampleWorkspace)),
      clearWorkspace: () => {
        sessionStorage.removeItem(STORAGE_KEY);
        write(emptyWorkspace);
      },
    }),
    [data, ready, update],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return context;
}
