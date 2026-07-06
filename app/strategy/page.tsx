"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HeartPulse, AlertTriangle, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { RACE_STATIONS } from "@/lib/data/strategy";
import { getPerspective } from "@/lib/data/athletes";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export default function StrategyPage() {
  const [open, setOpen] = useState<string | null>(null);
  const athlete = useAppStore((s) => s.settings.athlete);
  const { you } = getPerspective(athlete);

  return (
    <div>
      <PageHeader
        emoji="🗺️"
        title="Race Strategy"
        subtitle={`8 runs, 8 stations, one plan. Your shares are highlighted, ${you.name}.`}
      />

      <Card className="mb-4 flex items-center justify-around text-center">
        <div>
          <p className="text-2xl font-bold text-accent">3.2km</p>
          <p className="text-[11px] text-muted">total running</p>
        </div>
        <div className="h-8 w-px bg-(--card-border)" />
        <div>
          <p className="text-2xl font-bold text-accent">8</p>
          <p className="text-[11px] text-muted">stations</p>
        </div>
        <div className="h-8 w-px bg-(--card-border)" />
        <div>
          <p className="text-2xl font-bold text-accent">2</p>
          <p className="text-[11px] text-muted">athletes, one team</p>
        </div>
      </Card>

      <div className="flex flex-col items-stretch">
        <RunLeg first />
        {RACE_STATIONS.map((station, i) => {
          const isOpen = open === station.id;
          const youLead = station.lead === you.id;
          const yourShare = you.id === "coco" ? station.cocoShare : station.maxShare;
          return (
            <Fragment key={station.id}>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Card
                  className={cn("cursor-pointer transition-all", isOpen && "border-accent/40")}
                  onClick={() => setOpen(isOpen ? null : station.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{station.emoji}</span>
                      <div>
                        <h3 className="font-semibold">{station.name}</h3>
                        <p className="text-xs text-muted">
                          {youLead ? `You lead (${yourShare})` : `${you.id === "coco" ? "Max" : "Coco"} leads`} · Coco{" "}
                          {station.cocoShare} / Max {station.maxShare}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {youLead && (
                        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-bold text-accent">
                          YOURS
                        </span>
                      )}
                      <ChevronDown size={18} className={cn("text-muted transition-transform", isOpen && "rotate-180")} />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-(--card-border) pt-4">
                          <div>
                            <CardLabel>Recommended Split</CardLabel>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {station.recommendedScheme.map((s, idx) => {
                                const isYours = s.startsWith(you.name);
                                return (
                                  <span
                                    key={idx}
                                    className={cn(
                                      "rounded-full px-3 py-1 text-xs font-semibold",
                                      isYours ? "bg-accent/20 text-accent" : "bg-(--ring-track) text-foreground/80"
                                    )}
                                  >
                                    {s}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                          <div>
                            <CardLabel>Coaching Notes</CardLabel>
                            <p className="mt-1 text-sm leading-relaxed text-foreground/85">{station.coachingNotes}</p>
                          </div>
                          <div className="flex gap-2 rounded-2xl bg-danger/10 p-3">
                            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" />
                            <p className="text-xs leading-relaxed text-foreground/85">{station.commonMistakes}</p>
                          </div>
                          <div className="flex gap-2 rounded-2xl bg-(--ring-track) p-3">
                            <HeartPulse size={16} className="mt-0.5 shrink-0 text-accent" />
                            <p className="text-xs leading-relaxed text-foreground/85">{station.heartRateAdvice}</p>
                          </div>
                          <Link
                            href="/library"
                            className="flex items-center gap-1.5 text-xs font-semibold text-accent"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <BookOpen size={14} /> Technique in Exercise Library
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
              {i < RACE_STATIONS.length - 1 ? <RunLeg /> : <FinishLeg />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

function RunLeg({ first }: { first?: boolean }) {
  return (
    <div className="flex flex-col items-center py-1.5">
      {!first && <div className="h-3 w-px bg-(--card-border)" />}
      <span className="my-1 flex items-center gap-1.5 rounded-full border border-(--card-border) px-3 py-1 text-[11px] font-semibold text-muted">
        🏃 400m Run
      </span>
      <div className="h-3 w-px bg-(--card-border)" />
    </div>
  );
}

function FinishLeg() {
  return (
    <div className="flex flex-col items-center py-2">
      <div className="h-3 w-px bg-(--card-border)" />
      <span className="mt-2 rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground shadow-lg shadow-accent/25">
        🏆 FINISH
      </span>
    </div>
  );
}
