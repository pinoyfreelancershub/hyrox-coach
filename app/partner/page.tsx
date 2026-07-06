"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel, CardTitle } from "@/components/ui/card";
import { RACE_STATIONS } from "@/lib/data/strategy";
import { getPerspective } from "@/lib/data/athletes";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export default function PartnerPage() {
  const { settings, logs } = useAppStore();
  const { you, partner } = getPerspective(settings.athlete);
  const struggles = logs.filter((l) => l.partnerStruggled).length;

  return (
    <div>
      <PageHeader
        emoji={partner.emoji}
        title={`Partner: ${partner.name}`}
        subtitle={`${partner.role} — ${partner.tagline}. You win together or not at all.`}
      />

      {struggles > 0 && (
        <Card className="mb-4 border-accent/30 bg-accent/10">
          <p className="text-sm leading-relaxed">
            🧠 {partner.name} was flagged as struggling in <b>{struggles}</b> session{struggles > 1 ? "s" : ""} — the
            race plan below already leans the shared stations further toward {you.name}. Keep {partner.name}&apos;s
            strong stations protected.
          </p>
        </Card>
      )}

      <div className="mb-4 grid grid-cols-2 gap-4">
        <Card>
          <CardLabel className="text-success">Strengths</CardLabel>
          <ul className="mt-2 space-y-1.5">
            {partner.strengths.map((s) => (
              <li key={s} className="flex gap-1.5 text-sm">
                <span className="text-success">✓</span> {s}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardLabel className="text-danger">Weaknesses</CardLabel>
          <ul className="mt-2 space-y-1.5">
            {partner.weaknesses.map((s) => (
              <li key={s} className="flex gap-1.5 text-sm">
                <span className="text-danger">•</span> {s}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mb-4">
        <CardLabel>{partner.name}&apos;s race responsibilities</CardLabel>
        <ul className="mt-2 space-y-1.5">
          {partner.responsibilities.map((r) => (
            <li key={r} className="flex gap-1.5 text-sm">
              <span className="text-accent">→</span> {r}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4">
        <CardTitle className="text-base">Who does what on race day</CardTitle>
        <div className="mt-3 space-y-2">
          {RACE_STATIONS.map((s, i) => {
            const leadIsYou = s.lead === you.id;
            const leadName = s.lead === "coco" ? "Coco" : "Max";
            const leadShare = s.lead === "coco" ? s.cocoShare : s.maxShare;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3"
              >
                <span className="w-7 text-center text-lg">{s.emoji}</span>
                <span className="flex-1 text-sm font-medium">{s.name}</span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-bold",
                    leadIsYou ? "bg-accent/15 text-accent" : "bg-sky-400/15 text-sky-400"
                  )}
                >
                  {leadName} {leadShare}
                </span>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">
          Badge shows who carries the bigger share ({you.name} in green). Exact rep schemes are on the Strategy screen.
        </p>
      </Card>

      <CardLabel className="mb-2 ml-1">{partner.name}&apos;s training week</CardLabel>
      <div className="space-y-3">
        {partner.week.map((d, i) => (
          <motion.div key={d.day} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="py-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold">{d.day}</h3>
                <span className="text-xs font-semibold text-accent">{d.focus}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d.detail}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
