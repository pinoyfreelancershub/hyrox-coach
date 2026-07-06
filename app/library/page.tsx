"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Image as ImageIcon } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { EXERCISE_LIBRARY } from "@/lib/data/exercises";
import { cn } from "@/lib/utils";

export default function LibraryPage() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      <PageHeader emoji="📚" title="Exercise Library" subtitle="Technique, mistakes, scaling & race strategy for every movement." />

      <div className="space-y-3">
        {EXERCISE_LIBRARY.map((ex, i) => {
          const isOpen = open === ex.slug;
          return (
            <motion.div key={ex.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card className={cn("cursor-pointer", isOpen && "border-accent/40")} onClick={() => setOpen(isOpen ? null : ex.slug)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{ex.emoji}</span>
                    <div>
                      <h3 className="font-semibold">{ex.name}</h3>
                      <p className="line-clamp-1 text-xs text-muted">{ex.description}</p>
                    </div>
                  </div>
                  <ChevronDown size={18} className={cn("shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-4 border-t border-(--card-border) pt-4">
                        <p className="text-sm leading-relaxed text-foreground/85">{ex.description}</p>

                        <div className="flex h-28 items-center justify-center gap-2 rounded-2xl border border-dashed border-(--card-border) text-xs text-muted">
                          <ImageIcon size={16} /> Movement demo
                        </div>

                        <Section label="Technique">
                          {ex.technique.map((t) => (
                            <li key={t} className="flex gap-2 text-sm text-foreground/85">
                              <span className="text-success">✓</span> {t}
                            </li>
                          ))}
                        </Section>

                        <Section label="Common Mistakes">
                          {ex.mistakes.map((t) => (
                            <li key={t} className="flex gap-2 text-sm text-foreground/85">
                              <span className="text-danger">✕</span> {t}
                            </li>
                          ))}
                        </Section>

                        <Section label="Scaling Options">
                          {ex.scaling.map((t) => (
                            <li key={t} className="flex gap-2 text-sm text-foreground/85">
                              <span className="text-accent">→</span> {t}
                            </li>
                          ))}
                        </Section>

                        <div>
                          <CardLabel>Muscles Used</CardLabel>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {ex.muscles.map((m) => (
                              <span key={m} className="rounded-full bg-(--ring-track) px-3 py-1 text-xs font-medium">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-accent/10 p-3">
                          <CardLabel className="text-accent">Race Strategy</CardLabel>
                          <p className="mt-1 text-sm leading-relaxed text-foreground/90">{ex.raceStrategy}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <CardLabel>{label}</CardLabel>
      <ul className="mt-2 space-y-1.5">{children}</ul>
    </div>
  );
}
