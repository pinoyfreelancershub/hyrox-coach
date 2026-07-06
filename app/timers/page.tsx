"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, formatClock } from "@/lib/utils";
import { beep, speak, haptic, timerTick } from "@/lib/sound";
import { useAppStore } from "@/store/useAppStore";

type Mode = "stopwatch" | "countdown" | "emom" | "amrap" | "interval" | "rest";

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "stopwatch", label: "Workout", hint: "Counts up — free session timer" },
  { id: "countdown", label: "Countdown", hint: "Simple count down to zero" },
  { id: "emom", label: "EMOM", hint: "Every minute on the minute" },
  { id: "amrap", label: "AMRAP", hint: "As many rounds as possible" },
  { id: "interval", label: "Interval", hint: "Work / rest cycles" },
  { id: "rest", label: "Rest", hint: "Quick between-set rest" },
];

export default function TimersPage() {
  const { sound, voice } = useAppStore((s) => s.settings);
  const [mode, setMode] = useState<Mode>("stopwatch");

  // Config
  const [minutes, setMinutes] = useState(10); // countdown / amrap / emom total
  const [workSec, setWorkSec] = useState(40);
  const [restSec, setRestSec] = useState(20);
  const [rounds, setRounds] = useState(8);
  const [quickRest, setQuickRest] = useState(90);

  // Engine
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // seconds elapsed since start
  const startedRef = useRef(false);

  const reset = useCallback(() => {
    setRunning(false);
    setElapsed(0);
    startedRef.current = false;
  }, []);

  useEffect(() => reset(), [mode, reset]);

  const totalSeconds =
    mode === "countdown" || mode === "amrap" || mode === "emom"
      ? minutes * 60
      : mode === "interval"
        ? rounds * (workSec + restSec)
        : mode === "rest"
          ? quickRest
          : Infinity;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        cueForTick(next);
        if (next >= totalSeconds) {
          setRunning(false);
          if (sound) beep(1320, 500, 0.2);
          if (voice) speak("Time! Great work.");
          haptic([80, 60, 80, 60, 120]);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, totalSeconds, mode, sound, voice, workSec, restSec]);

  function cueForTick(sec: number) {
    if (mode === "countdown" || mode === "amrap" || mode === "rest") {
      timerTick(totalSeconds - sec, sound, voice);
      if (mode === "amrap" && voice && totalSeconds - sec === 60) speak("One minute remaining");
    } else if (mode === "emom") {
      const inMinute = sec % 60;
      if (inMinute === 0 && sec < totalSeconds) {
        if (sound) beep(1100, 250, 0.2);
        if (voice) speak(`Minute ${Math.floor(sec / 60) + 1}`);
        haptic(40);
      } else if (inMinute >= 57) {
        if (sound) beep(880, 100);
      }
    } else if (mode === "interval") {
      const cycle = workSec + restSec;
      const inCycle = sec % cycle;
      if (inCycle === 0 && sec < totalSeconds) {
        if (sound) beep(1100, 250, 0.2);
        if (voice) speak("Work");
        haptic(40);
      } else if (inCycle === workSec) {
        if (sound) beep(660, 250, 0.2);
        if (voice) speak("Rest");
        haptic(40);
      } else {
        const phaseLeft = inCycle < workSec ? workSec - inCycle : cycle - inCycle;
        if (phaseLeft <= 3 && sound) beep(880, 90);
      }
    }
  }

  // Display values
  let big = formatClock(elapsed);
  let small = "";
  let phase = "";
  if (mode === "countdown" || mode === "amrap" || mode === "rest") {
    big = formatClock(Math.max(0, totalSeconds - elapsed));
    small = `of ${formatClock(totalSeconds)}`;
    phase = mode === "amrap" ? "AMRAP — keep moving" : "";
  } else if (mode === "emom") {
    const inMinute = elapsed % 60;
    big = formatClock(60 - inMinute === 60 ? 0 : 60 - inMinute);
    small = `Minute ${Math.min(Math.floor(elapsed / 60) + 1, minutes)} of ${minutes}`;
  } else if (mode === "interval") {
    const cycle = workSec + restSec;
    const inCycle = elapsed % cycle;
    const working = inCycle < workSec;
    big = formatClock(working ? workSec - inCycle : cycle - inCycle);
    small = `Round ${Math.min(Math.floor(elapsed / cycle) + 1, rounds)} of ${rounds}`;
    phase = elapsed >= totalSeconds ? "Done" : working ? "WORK" : "REST";
  }
  const finished = elapsed >= totalSeconds && totalSeconds !== Infinity;

  const startPause = () => {
    if (finished) return reset();
    if (!running && !startedRef.current) {
      startedRef.current = true;
      if (voice) speak("3, 2, 1, go");
      if (sound) beep(1100, 200, 0.18);
    }
    setRunning((r) => !r);
    haptic(20);
  };

  return (
    <div>
      <PageHeader emoji="⏱️" title="Timers" subtitle="Big numbers. Voice cues. No excuses." />

      {/* Mode selector */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              "rounded-2xl py-2.5 text-sm font-semibold transition-all",
              mode === m.id ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20" : "glass text-muted"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="mb-4 text-center text-xs text-muted">{MODES.find((m) => m.id === mode)?.hint}</p>

      {/* Display */}
      <Card className="flex flex-col items-center py-10">
        {phase && (
          <span
            className={cn(
              "mb-2 rounded-full px-4 py-1 text-xs font-bold tracking-widest",
              phase === "WORK" ? "bg-accent/20 text-accent" : "bg-(--ring-track) text-muted"
            )}
          >
            {phase}
          </span>
        )}
        <motion.div
          key={big}
          initial={{ scale: 0.98, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "font-mono text-[76px] font-bold leading-none tabular-nums tracking-tight",
            finished && "text-accent"
          )}
        >
          {finished ? "DONE" : big}
        </motion.div>
        {small && <p className="mt-3 text-sm text-muted">{small}</p>}

        <div className="mt-8 flex items-center gap-4">
          <Button variant="secondary" size="md" onClick={reset} aria-label="Reset">
            <RotateCcw size={18} />
          </Button>
          <Button size="lg" className="h-16 w-16 rounded-full p-0" onClick={startPause} aria-label="Start or pause">
            {running ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
          </Button>
        </div>
      </Card>

      {/* Config */}
      <Card className="mt-4">
        <CardLabel>Settings</CardLabel>
        <div className="mt-2 space-y-1">
          {(mode === "countdown" || mode === "amrap" || mode === "emom") && (
            <Stepper label={mode === "emom" ? "Total minutes" : "Minutes"} value={minutes} onChange={setMinutes} min={1} max={60} disabled={running} />
          )}
          {mode === "interval" && (
            <>
              <Stepper label="Work (seconds)" value={workSec} onChange={setWorkSec} min={5} max={300} step={5} disabled={running} />
              <Stepper label="Rest (seconds)" value={restSec} onChange={setRestSec} min={5} max={300} step={5} disabled={running} />
              <Stepper label="Rounds" value={rounds} onChange={setRounds} min={1} max={30} disabled={running} />
            </>
          )}
          {mode === "rest" && (
            <>
              <Stepper label="Rest (seconds)" value={quickRest} onChange={setQuickRest} min={15} max={600} step={15} disabled={running} />
              <div className="flex gap-2 pt-2">
                {[30, 60, 90, 120].map((s) => (
                  <button
                    key={s}
                    disabled={running}
                    onClick={() => setQuickRest(s)}
                    className={cn(
                      "flex-1 rounded-xl py-2 text-sm font-semibold",
                      quickRest === s ? "bg-accent text-accent-foreground" : "bg-(--ring-track) text-muted"
                    )}
                  >
                    {s}s
                  </button>
                ))}
              </div>
            </>
          )}
          {mode === "stopwatch" && <p className="py-2 text-sm text-muted">Free-running session timer. Press play and train.</p>}
        </div>
      </Card>
    </div>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button
          disabled={disabled}
          onClick={() => onChange(Math.max(min, value - step))}
          className="h-9 w-9 rounded-full bg-(--ring-track) text-lg font-bold disabled:opacity-30"
        >
          −
        </button>
        <span className="w-10 text-center text-lg font-bold tabular-nums">{value}</span>
        <button
          disabled={disabled}
          onClick={() => onChange(Math.min(max, value + step))}
          className="h-9 w-9 rounded-full bg-(--ring-track) text-lg font-bold disabled:opacity-30"
        >
          +
        </button>
      </div>
    </div>
  );
}
