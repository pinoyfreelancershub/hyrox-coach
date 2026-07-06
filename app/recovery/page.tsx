"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress";
import { SliderRow } from "@/components/ui/inputs";
import { useAppStore, recoveryScore } from "@/store/useAppStore";
import { todayKey } from "@/lib/utils";

const ROUTINES = [
  {
    title: "Post-Workout Stretch",
    emoji: "🧘",
    time: "8 min",
    steps: ["Couch stretch — 1min/side", "Pigeon pose — 1min/side", "Standing calf stretch — 45s/side", "Doorway pec stretch — 45s/side", "Deep squat hold — 2×30s"],
  },
  {
    title: "Foam Rolling",
    emoji: "🪵",
    time: "6 min",
    steps: ["Quads — 60s/side, slow passes", "Glutes — 45s/side", "Calves — 45s/side", "Lats — 45s/side", "Pause 20-30s on tender spots, keep breathing"],
  },
  {
    title: "Mobility Flow",
    emoji: "🌊",
    time: "10 min",
    steps: ["90/90 hip switches — 10 reps", "World's greatest stretch — 5/side", "Thoracic rotations — 10/side", "Ankle rocks against wall — 10/side", "Cat-cow — 10 slow reps"],
  },
  {
    title: "Pre-Sleep Wind-down",
    emoji: "😴",
    time: "5 min",
    steps: ["Legs up the wall — 3min", "Box breathing 4-4-4-4 — 2min", "Screens away, room cool and dark"],
  },
];

export default function RecoveryPage() {
  const { logs, recovery, setRecovery } = useAppStore();
  const today = todayKey();
  const entry = recovery[today] ?? { sleepHours: 0, waterGlasses: 0, soreness: 3 };
  const rec = recoveryScore(logs, recovery);

  return (
    <div>
      <PageHeader emoji="💚" title="Recovery" subtitle="Fitness = training + recovery. Track both." />

      <Card className="mb-4 flex items-center gap-5">
        <ProgressRing value={rec.score} size={110} stroke={10} label={`${rec.score}`} sublabel={rec.label} />
        <div className="flex-1">
          <CardTitle className="text-base">Recovery Score</CardTitle>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Built from your last workout log, sleep, water and soreness. Above 80 = push. Below 40 = today should be easy.
          </p>
        </div>
      </Card>

      <Card className="mb-4">
        <CardLabel>Today&apos;s Check-in</CardLabel>
        <div className="mt-1 divide-y divide-(--card-border)">
          <SliderRow label="Sleep last night (hours)" value={entry.sleepHours} onChange={(v) => setRecovery(today, { sleepHours: v })} min={0} max={12} lowHint="0h" highHint="12h" />
          <SliderRow label="Water today (glasses)" value={entry.waterGlasses} onChange={(v) => setRecovery(today, { waterGlasses: v })} min={0} max={12} lowHint="0" highHint="12" />
          <SliderRow label="Muscle soreness" value={entry.soreness} onChange={(v) => setRecovery(today, { soreness: v })} lowHint="None" highHint="Can't sit down" />
        </div>
      </Card>

      <div className="space-y-3">
        {ROUTINES.map((r, i) => (
          <motion.div key={r.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">
                  <span className="mr-2">{r.emoji}</span>
                  {r.title}
                </h3>
                <span className="rounded-full bg-(--ring-track) px-2.5 py-1 text-[11px] font-semibold text-muted">{r.time}</span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {r.steps.map((s) => (
                  <li key={s} className="flex gap-2 text-sm text-foreground/85">
                    <span className="text-accent">•</span> {s}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
