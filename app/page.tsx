"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, HeartPulse, ChevronRight, Play } from "lucide-react";
import { Card, CardLabel, CardTitle } from "@/components/ui/card";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAppStore, computeStreak, lastLogBefore, recoveryScore } from "@/store/useAppStore";
import { generateWorkout } from "@/lib/workouts";
import { MOTIVATIONAL_QUOTES } from "@/lib/data/strategy";
import { getPerspective } from "@/lib/data/athletes";
import { daysBetween, greeting, todayKey } from "@/lib/utils";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.05 * i, duration: 0.4 },
});

export default function HomePage() {
  const { settings, logs, completions, recovery } = useAppStore();
  const today = todayKey();
  const { you } = getPerspective(settings.athlete);

  const workout = useMemo(
    () => generateWorkout(new Date(), lastLogBefore(logs), settings.athlete),
    [logs, settings.athlete]
  );
  const done = completions[today] ?? [];
  const completionPct = workout.blocks.length
    ? Math.round((done.filter((id) => workout.blocks.some((b) => b.id === id)).length / workout.blocks.length) * 100)
    : 0;

  const daysToRace = daysBetween(new Date(), new Date(settings.raceDate + "T00:00:00"));
  const streak = computeStreak(logs);
  const rec = recoveryScore(logs, recovery);

  // Weekly ring: logged days out of the last 7
  const weekLogged = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (logs.some((l) => l.date === todayKey(d))) count++;
    }
    return count;
  }, [logs]);

  const quote =
    MOTIVATIONAL_QUOTES[Math.abs(daysBetween(new Date("2026-01-01"), new Date())) % MOTIVATIONAL_QUOTES.length];

  return (
    <div className="space-y-4">
      <motion.header {...fade(0)} className="pt-2">
        <p className="text-sm text-muted">
          {greeting()}, {settings.athlete ? you.name : "athlete"} {settings.athlete ? you.emoji : ""}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          {daysToRace > 1 && (
            <>
              <span className="text-accent">{daysToRace} days</span> to race day
            </>
          )}
          {daysToRace === 1 && (
            <>
              Race day is <span className="text-accent">tomorrow</span>
            </>
          )}
          {daysToRace === 0 && (
            <>
              It&apos;s <span className="text-accent">RACE DAY</span> 🏆
            </>
          )}
          {daysToRace < 0 && <>Race complete — legend status 🏅</>}
        </h1>
      </motion.header>

      {/* Today's workout */}
      <motion.div {...fade(1)}>
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardLabel>Today&apos;s Workout</CardLabel>
              <CardTitle className="mt-1 text-xl">
                {workout.emoji} {workout.title}
              </CardTitle>
              <p className="mt-1 text-sm text-muted">{workout.focus}</p>
            </div>
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent tabular-nums">
              {completionPct}%
            </span>
          </div>
          <ProgressBar value={completionPct} className="mt-4" />
          {workout.adaptations.length > 0 && (
            <p className="mt-3 rounded-2xl bg-accent/10 p-3 text-xs text-accent">
              🧠 Coach adapted today: {workout.adaptations[0]}
            </p>
          )}
          <div className="mt-4 flex gap-2">
            <Link href="/workout" className="flex-1">
              <Button className="w-full" size="md">
                <Play size={16} />
                {completionPct > 0 && completionPct < 100 ? "Continue Workout" : "Start Workout"}
              </Button>
            </Link>
            <Link href="/timers">
              <Button variant="secondary" size="md">
                Timer
              </Button>
            </Link>
          </div>
        </Card>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div {...fade(2)}>
          <Card className="flex flex-col items-center py-6">
            <CardLabel>This Week</CardLabel>
            <div className="mt-3">
              <ProgressRing value={(weekLogged / 7) * 100} label={`${weekLogged}/7`} sublabel="sessions" />
            </div>
          </Card>
        </motion.div>
        <motion.div {...fade(3)} className="flex flex-col gap-4">
          <Card className="flex items-center gap-3 py-4">
            <div className="rounded-2xl bg-accent/15 p-2.5 text-accent">
              <Flame size={20} />
            </div>
            <div>
              <p className="text-xl font-bold leading-none tabular-nums">{streak}</p>
              <p className="mt-1 text-[11px] text-muted">day streak</p>
            </div>
          </Card>
          <Link href="/recovery">
            <Card className="flex items-center gap-3 py-4">
              <div className="rounded-2xl bg-accent/15 p-2.5 text-accent">
                <HeartPulse size={20} />
              </div>
              <div>
                <p className="text-xl font-bold leading-none tabular-nums">{rec.score}</p>
                <p className="mt-1 text-[11px] text-muted">{rec.label}</p>
              </div>
            </Card>
          </Link>
        </motion.div>
      </div>

      {/* Today's focus */}
      <motion.div {...fade(4)}>
        <Card>
          <CardLabel>Today&apos;s Focus</CardLabel>
          <p className="mt-2 text-sm leading-relaxed text-foreground/90">{workout.intent}</p>
        </Card>
      </motion.div>

      {/* Quote */}
      <motion.div {...fade(5)}>
        <Card className="border-accent/20 bg-accent/5">
          <p className="text-center text-[15px] font-medium italic leading-relaxed">“{quote}”</p>
        </Card>
      </motion.div>

      {/* Race day shortcut */}
      <motion.div {...fade(6)}>
        <Link href="/race-day">
          <Card className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">🏁 Race Day Hub</CardTitle>
              <p className="mt-0.5 text-xs text-muted">Checklist, timeline & countdown</p>
            </div>
            <ChevronRight size={18} className="text-muted" />
          </Card>
        </Link>
      </motion.div>
    </div>
  );
}
