"use client";

import { motion } from "framer-motion";
import { ATHLETES } from "@/lib/data/athletes";
import { AthleteId } from "@/lib/types";
import { useAppStore } from "@/store/useAppStore";
import { haptic } from "@/lib/sound";
import { celebrate } from "@/lib/confetti";

/** First-launch fullscreen chooser: are you Max or Coco? */
export function ProfilePicker() {
  const setSettings = useAppStore((s) => s.setSettings);

  const choose = (athlete: AthleteId) => {
    setSettings({ athlete });
    haptic([30, 30, 60]);
    celebrate();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-background px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Hybrid Race Coach</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Who&apos;s training?</h1>
        <p className="mt-2 text-sm text-muted">
          Pick your profile — workouts, splits and coaching flip to your side of the duo.
        </p>
      </motion.div>

      <div className="grid w-full max-w-sm grid-cols-2 gap-4">
        {(Object.keys(ATHLETES) as AthleteId[]).map((id, i) => {
          const a = ATHLETES[id];
          return (
            <motion.button
              key={id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200, damping: 20 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => choose(id)}
              className="glass flex flex-col items-center rounded-3xl px-4 py-8 text-center transition-colors hover:border-accent/50"
            >
              <span className="text-5xl">{a.emoji}</span>
              <span className="mt-4 text-xl font-bold">{a.name}</span>
              <span className="mt-1 text-xs font-semibold text-accent">{a.role}</span>
              <span className="mt-2 text-[11px] leading-relaxed text-muted">{a.tagline}</span>
            </motion.button>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center text-xs text-muted"
      >
        You can switch anytime in Settings.
      </motion.p>
    </motion.div>
  );
}
