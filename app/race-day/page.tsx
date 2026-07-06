"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/sound";

const CHECKLIST = [
  { id: "shoes", label: "Race shoes (broken in, laces checked)", emoji: "👟" },
  { id: "socks", label: "Spare socks", emoji: "🧦" },
  { id: "kit", label: "Race kit + bib / registration", emoji: "🎽" },
  { id: "nutrition", label: "Pre-race snack + gel or banana", emoji: "🍌" },
  { id: "water", label: "Water bottle", emoji: "💧" },
  { id: "electrolytes", label: "Electrolytes", emoji: "🧂" },
  { id: "towel", label: "Small towel + chalk (if allowed)", emoji: "🤍" },
  { id: "plan", label: "Splits reviewed with partner", emoji: "🗺️" },
];

const TIMELINE = [
  { time: "-2h00", event: "Wake & breakfast", detail: "Familiar carbs — oats, toast, banana. Sip water steadily." },
  { time: "-1h15", event: "Arrive at venue", detail: "Check in, find the course, locate your start corral." },
  { time: "-1h00", event: "Walk the course", detail: "See every station and the run loop. No surprises later." },
  { time: "-0h35", event: "Warm-up", detail: "20-minute race warm-up from the Warm-up screen." },
  { time: "-0h20", event: "Final fuel", detail: "Last sips of fluid + half a gel or a few dates if you use them." },
  { time: "-0h10", event: "Corral + plan check", detail: "One last split review with your partner. Breathe. Smile." },
  { time: "0h00", event: "GO 🏁", detail: "First run EASY. Trust the plan. Enjoy every station." },
];

export default function RaceDayPage() {
  const { settings, checklist, toggleChecklist } = useAppStore();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const race = new Date(settings.raceDate + "T09:00:00");
  const diffMs = race.getTime() - now.getTime();
  const past = diffMs <= 0;
  const d = Math.floor(diffMs / 86400000);
  const h = Math.floor((diffMs % 86400000) / 3600000);
  const m = Math.floor((diffMs % 3600000) / 60000);
  const s = Math.floor((diffMs % 60000) / 1000);

  const doneCount = CHECKLIST.filter((c) => checklist[c.id]).length;

  return (
    <div>
      <PageHeader emoji="🏁" title="Race Day" subtitle="Everything is ready. Now you just show up and execute." />

      <Card className="mb-4 py-6 text-center">
        <CardLabel>Countdown to start (9:00 AM)</CardLabel>
        {past ? (
          <p className="mt-3 text-3xl font-bold text-accent">It&apos;s happening! 🏆</p>
        ) : (
          <div className="mt-3 flex items-end justify-center gap-3 font-mono tabular-nums">
            <TimeUnit v={d} label="days" />
            <TimeUnit v={h} label="hrs" />
            <TimeUnit v={m} label="min" />
            <TimeUnit v={s} label="sec" accent />
          </div>
        )}
      </Card>

      <Card className="mb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Kit Checklist</CardTitle>
          <span className="text-sm font-bold text-accent tabular-nums">
            {doneCount}/{CHECKLIST.length}
          </span>
        </div>
        <ProgressBar value={(doneCount / CHECKLIST.length) * 100} className="mt-3" />
        <div className="mt-4 space-y-1">
          {CHECKLIST.map((item, i) => {
            const done = !!checklist[item.id];
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => {
                  toggleChecklist(item.id);
                  haptic(12);
                }}
                className="flex w-full items-center gap-3 rounded-2xl px-2 py-2.5 text-left transition-colors hover:bg-(--ring-track)"
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                    done ? "border-accent bg-accent text-accent-foreground" : "border-(--card-border)"
                  )}
                >
                  {done && <Check size={13} strokeWidth={3} />}
                </span>
                <span className="text-lg">{item.emoji}</span>
                <span className={cn("text-sm font-medium", done && "text-muted line-through")}>{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </Card>

      <CardLabel className="mb-2 ml-1">Race Morning Timeline</CardLabel>
      <div className="relative ml-3 border-l border-(--card-border) pb-2 pl-5">
        {TIMELINE.map((t, i) => (
          <motion.div
            key={t.time}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="relative mb-5"
          >
            <span
              className={cn(
                "absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-background",
                i === TIMELINE.length - 1 ? "bg-accent" : "bg-(--muted)"
              )}
            />
            <p className="font-mono text-xs font-bold text-accent">{t.time}</p>
            <p className="mt-0.5 font-semibold leading-tight">{t.event}</p>
            <p className="mt-0.5 text-sm text-muted">{t.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TimeUnit({ v, label, accent }: { v: number; label: string; accent?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className={cn("text-4xl font-bold leading-none", accent && "text-accent")}>
        {String(Math.max(0, v)).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted">{label}</span>
    </div>
  );
}
