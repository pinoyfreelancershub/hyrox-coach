"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Timer, Video, Gauge, Activity } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { SliderRow, EffortPicker, Toggle } from "@/components/ui/inputs";
import { RestTimer } from "@/components/RestTimer";
import { useAppStore, lastLogBefore } from "@/store/useAppStore";
import { generateWorkout } from "@/lib/workouts";
import { getPerspective } from "@/lib/data/athletes";
import { cn, todayKey } from "@/lib/utils";
import { celebrate } from "@/lib/confetti";
import { haptic } from "@/lib/sound";
import { Effort, WorkoutLog } from "@/lib/types";

export default function WorkoutPage() {
  const { settings, logs, completions, toggleBlock, addLog } = useAppStore();
  const today = todayKey();
  const { partner } = getPerspective(settings.athlete);
  const workout = useMemo(
    () => generateWorkout(new Date(), lastLogBefore(logs), settings.athlete),
    [logs, settings.athlete]
  );
  const done = completions[today] ?? [];
  const doneCount = done.filter((id) => workout.blocks.some((b) => b.id === id)).length;
  const pct = workout.blocks.length ? Math.round((doneCount / workout.blocks.length) * 100) : 0;

  const [expanded, setExpanded] = useState<string | null>(null);
  const [restFor, setRestFor] = useState<{ id: string; seconds: number } | null>(null);
  const [showLog, setShowLog] = useState(false);
  const alreadyLogged = logs.some((l) => l.date === today);

  const handleToggle = (blockId: string) => {
    const wasDone = done.includes(blockId);
    toggleBlock(today, blockId);
    haptic(15);
    if (!wasDone) {
      const b = workout.blocks.find((bl) => bl.id === blockId);
      if (b && b.rest > 0) setRestFor({ id: blockId, seconds: b.rest });
      if (doneCount + 1 === workout.blocks.length) {
        celebrate();
        haptic([50, 50, 100]);
      }
    }
  };

  return (
    <div>
      <PageHeader emoji={workout.emoji} title={workout.title} subtitle={workout.focus} />

      <Card className="mb-4">
        <div className="flex items-center justify-between">
          <CardLabel>Session Progress</CardLabel>
          <span className="text-sm font-bold text-accent tabular-nums">
            {doneCount}/{workout.blocks.length}
          </span>
        </div>
        <ProgressBar value={pct} className="mt-2" />
        {workout.adaptations.map((a) => (
          <p key={a} className="mt-3 rounded-2xl bg-accent/10 p-3 text-xs leading-relaxed text-accent">
            🧠 {a}
          </p>
        ))}
        <p className="mt-3 text-xs leading-relaxed text-muted">{workout.intent}</p>
      </Card>

      <div className="space-y-3">
        {workout.blocks.map((block, i) => {
          const isDone = done.includes(block.id);
          const isOpen = expanded === block.id;
          return (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={cn("transition-all", isDone && "opacity-60")}>
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggle(block.id)}
                    aria-label={`Mark ${block.name} complete`}
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                      isDone ? "border-accent bg-accent text-accent-foreground" : "border-(--card-border)"
                    )}
                  >
                    {isDone && <Check size={15} strokeWidth={3} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <h3 className={cn("font-semibold leading-snug", isDone && "line-through")}>{block.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{block.description}</p>

                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
                      <span className="flex items-center gap-1 rounded-full bg-(--ring-track) px-2.5 py-1">
                        <Gauge size={12} className="text-accent" /> {block.targetPace}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-(--ring-track) px-2.5 py-1">
                        <Activity size={12} className="text-accent" /> {block.targetRPE}
                      </span>
                      {block.rest > 0 && (
                        <button
                          onClick={() => setRestFor({ id: block.id, seconds: block.rest })}
                          className="flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-accent"
                        >
                          <Timer size={12} /> Rest {block.rest}s
                        </button>
                      )}
                    </div>

                    {/* Video placeholder */}
                    <div className="mt-3 flex h-20 items-center justify-center gap-2 rounded-2xl border border-dashed border-(--card-border) text-xs text-muted">
                      <Video size={16} /> Technique video
                    </div>

                    <button
                      onClick={() => setExpanded(isOpen ? null : block.id)}
                      className="mt-3 flex items-center gap-1 text-xs font-semibold text-accent"
                    >
                      Coaching tips
                      <ChevronDown size={14} className={cn("transition-transform", isOpen && "rotate-180")} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          {block.tips.map((tip) => (
                            <li key={tip} className="mt-2 flex gap-2 text-sm text-foreground/85">
                              <span className="text-accent">•</span> {tip}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6">
        {alreadyLogged ? (
          <Card className="border-success/30 bg-success/10 text-center text-sm font-medium text-success">
            ✓ Session logged — tomorrow&apos;s workout will adapt to it
          </Card>
        ) : (
          <Button className="w-full" size="lg" onClick={() => setShowLog(true)}>
            Finish & Log Workout
          </Button>
        )}
      </div>

      <AnimatePresence>
        {restFor && <RestTimer seconds={restFor.seconds} onClose={() => setRestFor(null)} />}
        {showLog && (
          <LogSheet
            workoutTitle={workout.title}
            partnerName={partner.name}
            completionPercent={pct}
            onClose={() => setShowLog(false)}
            onSave={(log) => {
              addLog(log);
              setShowLog(false);
              celebrate();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function LogSheet({
  workoutTitle,
  partnerName,
  completionPercent,
  onClose,
  onSave,
}: {
  workoutTitle: string;
  partnerName: string;
  completionPercent: number;
  onClose: () => void;
  onSave: (log: WorkoutLog) => void;
}) {
  const [difficulty, setDifficulty] = useState(5);
  const [energy, setEnergy] = useState(7);
  const [breathing, setBreathing] = useState(5);
  const [legFatigue, setLegFatigue] = useState(5);
  const [upperFatigue, setUpperFatigue] = useState(5);
  const [confidence, setConfidence] = useState(7);
  const [running, setRunning] = useState<Effort>("moderate");
  const [wallBalls, setWallBalls] = useState<Effort>("moderate");
  const [devilPress, setDevilPress] = useState<Effort>("moderate");
  const [lunges, setLunges] = useState<Effort>("moderate");
  const [partnerStruggled, setPartnerStruggled] = useState(false);
  const [notes, setNotes] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border-t border-(--card-border) bg-background p-6 pb-10"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-(--ring-track)" />
        <h2 className="text-xl font-bold">How did it go?</h2>
        <p className="mt-1 text-xs text-muted">Your answers shape tomorrow&apos;s workout.</p>

        <div className="mt-3 divide-y divide-(--card-border)">
          <SliderRow label="Difficulty" value={difficulty} onChange={setDifficulty} lowHint="Cruised" highHint="Brutal" />
          <SliderRow label="Energy" value={energy} onChange={setEnergy} lowHint="Empty" highHint="Full tank" />
          <SliderRow label="Breathing" value={breathing} onChange={setBreathing} lowHint="Easy" highHint="Gasping" />
          <SliderRow label="Leg fatigue" value={legFatigue} onChange={setLegFatigue} lowHint="Fresh" highHint="Cooked" />
          <SliderRow label="Upper body fatigue" value={upperFatigue} onChange={setUpperFatigue} lowHint="Fresh" highHint="Cooked" />
          <SliderRow label="Confidence for race day" value={confidence} onChange={setConfidence} lowHint="Worried" highHint="Ready" />
          <EffortPicker label="Running felt…" value={running} onChange={setRunning} />
          <EffortPicker label="Wall balls felt…" value={wallBalls} onChange={setWallBalls} />
          <EffortPicker label="Devil press felt…" value={devilPress} onChange={setDevilPress} />
          <EffortPicker label="Lunges felt…" value={lunges} onChange={setLunges} />
          <Toggle
            label={`${partnerName} struggled today`}
            description="Shifts more race workload to you"
            checked={partnerStruggled}
            onChange={setPartnerStruggled}
          />
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes (optional)"
          rows={2}
          className="mt-3 w-full rounded-2xl border border-(--card-border) bg-(--card) p-3 text-sm outline-none placeholder:text-muted"
        />

        <div className="mt-4 flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-[2]"
            onClick={() =>
              onSave({
                date: todayKey(),
                workoutTitle,
                metrics: { difficulty, energy, breathing, legFatigue, upperFatigue, confidence },
                movements: { running, wallBalls, devilPress, lunges },
                partnerStruggled,
                notes: notes || undefined,
                completionPercent,
                loggedAt: Date.now(),
              })
            }
          >
            Save Log
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
