"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Timer } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WARMUPS } from "@/lib/workouts";
import { cn } from "@/lib/utils";

const OPTIONS = [5, 10, 20] as const;

export default function WarmupPage() {
  const [duration, setDuration] = useState<5 | 10 | 20>(10);
  const warmup = WARMUPS[duration];

  return (
    <div>
      <PageHeader emoji="🔥" title="Warm-up" subtitle="How much time do you have? The plan adjusts." />

      <div className="mb-4 grid grid-cols-3 gap-2">
        {OPTIONS.map((min) => (
          <button
            key={min}
            onClick={() => setDuration(min)}
            className={cn(
              "rounded-2xl py-4 text-center transition-all",
              duration === min ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20" : "glass text-muted"
            )}
          >
            <span className="block text-2xl font-bold">{min}</span>
            <span className="text-[11px] font-medium">minutes</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={duration}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <Card>
            <h2 className="text-lg font-bold">{warmup.title}</h2>
            <div className="mt-4 space-y-4">
              {warmup.steps.map((step, i) => (
                <div key={step.name} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
                      {i + 1}
                    </span>
                    {i < warmup.steps.length - 1 && <span className="mt-1 w-px flex-1 bg-(--card-border)" />}
                  </div>
                  <div className="pb-1">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-semibold leading-tight">{step.name}</h3>
                      <span className="shrink-0 font-mono text-xs font-bold text-accent">{step.duration}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <Link href="/timers" className="mt-4 block">
        <Button variant="secondary" className="w-full">
          <Timer size={16} /> Open a timer for this warm-up
        </Button>
      </Link>

      <Card className="mt-4 border-accent/20 bg-accent/5">
        <p className="text-sm leading-relaxed">
          <b>Rule of thumb:</b> a warm-up should leave you warm, loose and slightly buzzing — never tired. On race day,
          use the 20-minute version and finish ~15 minutes before the start.
        </p>
      </Card>
    </div>
  );
}
