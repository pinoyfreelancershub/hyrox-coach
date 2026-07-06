"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress";
import { useAppStore, computeStreak } from "@/store/useAppStore";
import { Effort } from "@/lib/types";
import { todayKey } from "@/lib/utils";

const effortScore = (e: Effort) => (e === "easy" ? 1 : e === "moderate" ? 2 : 3);

export default function StatsPage() {
  const { logs, recovery } = useAppStore();
  const streak = computeStreak(logs);

  const chartData = useMemo(
    () =>
      logs.map((l) => ({
        date: l.date.slice(5), // MM-DD
        difficulty: l.metrics.difficulty,
        energy: l.metrics.energy,
        confidence: l.metrics.confidence,
        legFatigue: l.metrics.legFatigue,
        running: 4 - effortScore(l.movements.running), // higher = easier = improving
        wallBalls: effortScore(l.movements.wallBalls),
        devilPress: effortScore(l.movements.devilPress),
        lunges: effortScore(l.movements.lunges),
        completion: l.completionPercent,
      })),
    [logs]
  );

  const weekLogged = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (logs.some((l) => l.date === todayKey(d))) count++;
    }
    return count;
  }, [logs]);

  const avgCompletion = logs.length
    ? Math.round(logs.reduce((sum, l) => sum + l.completionPercent, 0) / logs.length)
    : 0;

  const recoveryTrend = useMemo(
    () =>
      Object.entries(recovery)
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-7)
        .map(([date, r]) => ({ date: date.slice(5), sleep: r.sleepHours, water: r.waterGlasses, soreness: r.soreness })),
    [recovery]
  );

  if (!logs.length) {
    return (
      <div>
        <PageHeader emoji="📊" title="Statistics" subtitle="Your trends will appear here." />
        <Card className="py-10 text-center">
          <p className="text-4xl">📈</p>
          <p className="mt-3 font-semibold">No data yet</p>
          <p className="mx-auto mt-1 max-w-xs text-sm text-muted">
            Finish and log your first workout — every chart on this screen builds itself from your logs.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader emoji="📊" title="Statistics" subtitle={`${logs.length} session${logs.length > 1 ? "s" : ""} logged`} />

      <div className="mb-4 grid grid-cols-3 gap-3">
        <Card className="flex flex-col items-center py-4">
          <p className="text-2xl font-bold text-accent tabular-nums">{streak}</p>
          <p className="mt-1 text-[10px] text-muted">day streak</p>
        </Card>
        <Card className="flex flex-col items-center py-4">
          <p className="text-2xl font-bold text-accent tabular-nums">{avgCompletion}%</p>
          <p className="mt-1 text-[10px] text-muted">avg completion</p>
        </Card>
        <Card className="flex flex-col items-center py-4">
          <ProgressRing value={(weekLogged / 7) * 100} size={52} stroke={5} label={`${weekLogged}`} />
          <p className="mt-1 text-[10px] text-muted">this week</p>
        </Card>
      </div>

      <ChartCard label="Energy & Confidence Trend">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="gEnergy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: 16,
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--muted)" }}
          />
          <YAxis domain={[0, 10]} hide />
          <Area type="monotone" dataKey="energy" stroke="var(--accent)" fill="url(#gEnergy)" strokeWidth={2} name="Energy" />
          <Area type="monotone" dataKey="confidence" stroke="#38bdf8" fill="transparent" strokeWidth={2} name="Confidence" />
        </AreaChart>
      </ChartCard>

      <ChartCard label="Running Improvement" hint="Higher = running felt easier">
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: 16,
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--muted)" }}
          />
          <YAxis domain={[0, 3]} hide />
          <Area type="stepAfter" dataKey="running" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.15} strokeWidth={2} />
        </AreaChart>
      </ChartCard>

      <ChartCard label="Weakness Watch" hint="1 easy · 2 moderate · 3 hard — want these trending down">
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: 16,
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--muted)" }}
          />
          <YAxis domain={[0, 3]} hide />
          <Area type="monotone" dataKey="wallBalls" stroke="#f472b6" fill="transparent" strokeWidth={2} name="Wall balls" />
          <Area type="monotone" dataKey="devilPress" stroke="#fb923c" fill="transparent" strokeWidth={2} name="Devil press" />
          <Area type="monotone" dataKey="lunges" stroke="#a78bfa" fill="transparent" strokeWidth={2} name="Lunges" />
        </AreaChart>
      </ChartCard>
      <div className="mb-4 flex justify-center gap-4 text-[11px] text-muted">
        <span><span className="text-pink-400">●</span> Wall balls</span>
        <span><span className="text-orange-400">●</span> Devil press</span>
        <span><span className="text-violet-400">●</span> Lunges</span>
      </div>

      <ChartCard label="Workout Completion">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
              borderRadius: 16,
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--muted)" }}
          />
          <YAxis domain={[0, 100]} hide />
          <Bar dataKey="completion" fill="var(--accent)" radius={[6, 6, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ChartCard>

      {recoveryTrend.length > 0 && (
        <ChartCard label="Recovery Trend" hint="Sleep hours vs soreness">
          <AreaChart data={recoveryTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "var(--background)",
                border: "1px solid var(--card-border)",
                borderRadius: 16,
                fontSize: 12,
              }}
              labelStyle={{ color: "var(--muted)" }}
            />
            <YAxis domain={[0, 12]} hide />
            <Area type="monotone" dataKey="sleep" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.12} strokeWidth={2} />
            <Area type="monotone" dataKey="soreness" stroke="var(--danger)" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ChartCard>
      )}
    </div>
  );
}

function ChartCard({ label, hint, children }: { label: string; hint?: string; children: React.ReactElement }) {
  return (
    <Card className="mb-4">
      <CardLabel>{label}</CardLabel>
      {hint && <p className="mt-0.5 text-[11px] text-muted">{hint}</p>}
      <div className="mt-3 h-44">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
