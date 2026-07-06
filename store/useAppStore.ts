"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AppSettings, PersonalRecord, RecoveryEntry, WorkoutLog } from "@/lib/types";
import { todayKey } from "@/lib/utils";

interface AppState {
  settings: AppSettings;
  logs: WorkoutLog[];
  // per-date set of completed block ids for today's workout
  completions: Record<string, string[]>;
  checklist: Record<string, boolean>;
  recovery: Record<string, RecoveryEntry>;
  prs: PersonalRecord[];

  setSettings: (patch: Partial<AppSettings>) => void;
  toggleBlock: (date: string, blockId: string) => void;
  addLog: (log: WorkoutLog) => void;
  toggleChecklist: (item: string) => void;
  setRecovery: (date: string, patch: Partial<RecoveryEntry>) => void;
  addPR: (pr: PersonalRecord) => void;
  deletePR: (id: string) => void;
  resetAll: () => void;
  importData: (json: string) => boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  sound: true,
  voice: true,
  units: "metric",
  raceDate: "2026-07-11",
  athlete: null,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      settings: DEFAULT_SETTINGS,
      logs: [],
      completions: {},
      checklist: {},
      recovery: {},
      prs: [],

      setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),

      toggleBlock: (date, blockId) =>
        set((s) => {
          const current = s.completions[date] ?? [];
          const next = current.includes(blockId)
            ? current.filter((id) => id !== blockId)
            : [...current, blockId];
          return { completions: { ...s.completions, [date]: next } };
        }),

      addLog: (log) =>
        set((s) => ({
          logs: [...s.logs.filter((l) => l.date !== log.date), log].sort((a, b) =>
            a.date.localeCompare(b.date)
          ),
        })),

      toggleChecklist: (item) =>
        set((s) => ({ checklist: { ...s.checklist, [item]: !s.checklist[item] } })),

      setRecovery: (date, patch) =>
        set((s) => {
          const existing: RecoveryEntry = s.recovery[date] ?? { sleepHours: 0, waterGlasses: 0, soreness: 3 };
          return { recovery: { ...s.recovery, [date]: { ...existing, ...patch } } };
        }),

      addPR: (pr) => set((s) => ({ prs: [pr, ...s.prs] })),
      deletePR: (id) => set((s) => ({ prs: s.prs.filter((p) => p.id !== id) })),

      resetAll: () =>
        set({
          settings: DEFAULT_SETTINGS,
          logs: [],
          completions: {},
          checklist: {},
          recovery: {},
          prs: [],
        }),

      importData: (json) => {
        try {
          const data = JSON.parse(json);
          if (typeof data !== "object" || data === null) return false;
          set({
            settings: { ...DEFAULT_SETTINGS, ...data.settings },
            logs: Array.isArray(data.logs) ? data.logs : [],
            completions: data.completions ?? {},
            checklist: data.checklist ?? {},
            recovery: data.recovery ?? {},
            prs: Array.isArray(data.prs) ? data.prs : [],
          });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: "hyrox-coach-storage",
      storage: createJSONStorage(() => localStorage),
      // Deep-merge settings so new fields (e.g. athlete) get defaults on old saves
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AppState>;
        return {
          ...current,
          ...p,
          settings: { ...current.settings, ...(p.settings ?? {}) },
        };
      },
    }
  )
);

/** Most recent log strictly before the given date (defaults to today). */
export function lastLogBefore(logs: WorkoutLog[], date: string = todayKey()): WorkoutLog | null {
  const prior = logs.filter((l) => l.date < date);
  return prior.length ? prior[prior.length - 1] : null;
}

/** Consecutive-day streak of logged workouts ending today or yesterday. */
export function computeStreak(logs: WorkoutLog[]): number {
  if (!logs.length) return 0;
  const dates = new Set(logs.map((l) => l.date));
  let streak = 0;
  const cursor = new Date();
  // allow the streak to be alive if yesterday was logged but today isn't yet
  if (!dates.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (dates.has(todayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** 0-100 recovery score from latest log + today's recovery entry. */
export function recoveryScore(
  logs: WorkoutLog[],
  recovery: Record<string, RecoveryEntry>
): { score: number; label: string } {
  const last = logs.length ? logs[logs.length - 1] : null;
  const today = recovery[todayKey()];
  let score = 70;
  if (last) {
    score += (last.metrics.energy - 5) * 4;
    score -= (last.metrics.legFatigue - 5) * 3;
    score -= (last.metrics.upperFatigue - 5) * 2;
  }
  if (today) {
    score += Math.min(today.sleepHours, 9) * 2 - 12;
    score += Math.min(today.waterGlasses, 8) - 4;
    score -= (today.soreness - 5) * 3;
  }
  score = Math.round(Math.max(5, Math.min(100, score)));
  const label = score >= 80 ? "Primed" : score >= 60 ? "Ready" : score >= 40 ? "Manage load" : "Rest needed";
  return { score, label };
}
