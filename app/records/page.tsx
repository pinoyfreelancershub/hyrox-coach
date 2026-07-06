"use client";

import { useMemo, useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { formatClock, todayKey } from "@/lib/utils";
import { celebrate } from "@/lib/confetti";

export default function RecordsPage() {
  const { prs, addPR, deletePR } = useAppStore();
  const [movement, setMovement] = useState("");
  const [value, setValue] = useState("");

  // Race pace estimator inputs
  const [run400, setRun400] = useState(150); // seconds per 400m at comfortable effort
  const [stationMin, setStationMin] = useState(3.0); // avg minutes per station incl. transition

  const estimate = useMemo(() => {
    const runTotal = run400 * 1.08 * 8; // 8% race-fatigue buffer on 8 runs
    const stationTotal = stationMin * 60 * 8;
    return { total: runTotal + stationTotal, runTotal, stationTotal };
  }, [run400, stationMin]);

  const pacePerKm = (run400 / 400) * 1000;

  return (
    <div>
      <PageHeader emoji="🏅" title="Records & Calculators" subtitle="Track PRs and estimate your finish." />

      <Card className="mb-4">
        <CardTitle className="text-base">⏱️ Estimated Finish Time</CardTitle>
        <p className="mt-1 text-xs text-muted">Tune both sliders to your comfortable training numbers.</p>

        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium">Comfortable 400m time</span>
            <span className="font-mono font-bold text-accent">{formatClock(run400)}</span>
          </div>
          <input type="range" min={80} max={240} step={5} value={run400} onChange={(e) => setRun400(+e.target.value)} className="mt-1 w-full" />

          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-sm font-medium">Avg minutes per station (duo split)</span>
            <span className="font-mono font-bold text-accent">{stationMin.toFixed(1)}m</span>
          </div>
          <input type="range" min={1.5} max={6} step={0.5} value={stationMin} onChange={(e) => setStationMin(+e.target.value)} className="mt-1 w-full" />
        </div>

        <div className="mt-4 rounded-2xl bg-accent/10 p-4 text-center">
          <p className="text-3xl font-bold text-accent tabular-nums">{formatClock(estimate.total)}</p>
          <p className="mt-1 text-xs text-muted">
            ≈ {formatClock(estimate.runTotal)} running + {formatClock(estimate.stationTotal)} stations · run pace{" "}
            {formatClock(pacePerKm)}/km
          </p>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Includes an 8% fatigue buffer on runs. &ldquo;Finish comfortably&rdquo; means the estimate should feel almost easy on
          paper — if it doesn&apos;t, slow the plan down, not the race.
        </p>
      </Card>

      <Card className="mb-4">
        <CardTitle className="text-base">📏 RPE Cheat Sheet</CardTitle>
        <div className="mt-3 space-y-1.5 text-sm">
          {[
            ["1-3", "Easy — full conversation, nose breathing"],
            ["4-5", "Moderate — sentences, sustainable for an hour"],
            ["6-7", "Race pace — short phrases only"],
            ["8-9", "Hard — a word or two, minutes not hours"],
            ["10", "Max — save it for the final wall balls"],
          ].map(([rpe, desc]) => (
            <div key={rpe} className="flex gap-3">
              <span className="w-9 shrink-0 font-mono font-bold text-accent">{rpe}</span>
              <span className="text-foreground/85">{desc}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle className="text-base">🏆 Personal Records</CardTitle>
        <div className="mt-3 flex gap-2">
          <input
            value={movement}
            onChange={(e) => setMovement(e.target.value)}
            placeholder="Movement (e.g. 500m row)"
            className="min-w-0 flex-1 rounded-2xl border border-(--card-border) bg-(--card) px-3 py-2.5 text-sm outline-none placeholder:text-muted"
          />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="1:45"
            className="w-24 rounded-2xl border border-(--card-border) bg-(--card) px-3 py-2.5 text-sm outline-none placeholder:text-muted"
          />
          <Button
            size="sm"
            className="h-auto"
            disabled={!movement.trim() || !value.trim()}
            onClick={() => {
              addPR({ id: crypto.randomUUID(), movement: movement.trim(), value: value.trim(), date: todayKey() });
              setMovement("");
              setValue("");
              celebrate();
            }}
            aria-label="Add personal record"
          >
            <Plus size={16} />
          </Button>
        </div>

        {prs.length === 0 ? (
          <p className="mt-4 text-center text-sm text-muted">No PRs yet — set one this week. 💪</p>
        ) : (
          <div className="mt-4 space-y-2">
            {prs.map((pr) => (
              <div key={pr.id} className="flex items-center gap-3 rounded-2xl bg-(--ring-track) px-3 py-2.5">
                <div className="flex-1">
                  <p className="text-sm font-semibold">{pr.movement}</p>
                  <p className="text-[11px] text-muted">{pr.date}</p>
                </div>
                <span className="font-mono font-bold text-accent">{pr.value}</span>
                <button onClick={() => deletePR(pr.id)} className="p-1 text-muted hover:text-danger" aria-label={`Delete ${pr.movement} PR`}>
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
