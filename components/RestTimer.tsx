"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { formatClock } from "@/lib/utils";
import { timerTick } from "@/lib/sound";
import { useAppStore } from "@/store/useAppStore";
import { ProgressRing } from "@/components/ui/progress";

export function RestTimer({ seconds, onClose }: { seconds: number; onClose: () => void }) {
  const [left, setLeft] = useState(seconds);
  const { sound, voice } = useAppStore((s) => s.settings);
  const closed = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      setLeft((prev) => {
        const next = prev - 1;
        timerTick(next, sound, voice);
        if (next <= 0) {
          clearInterval(id);
          setTimeout(() => {
            if (!closed.current) onClose();
          }, 1200);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [sound, voice, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
    >
      <button
        onClick={() => {
          closed.current = true;
          onClose();
        }}
        className="absolute right-5 top-14 rounded-full bg-white/10 p-2 text-white"
        aria-label="Close rest timer"
      >
        <X size={20} />
      </button>
      <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Rest</p>
      <div className="relative flex items-center justify-center">
        <ProgressRing value={(left / seconds) * 100} size={220} stroke={12} />
        <div className="pointer-events-none absolute text-5xl font-bold tabular-nums text-white">
          {formatClock(Math.max(0, left))}
        </div>
      </div>
      {left <= 0 && <p className="mt-8 animate-pulse text-lg font-semibold text-accent">Go! 💪</p>}
    </motion.div>
  );
}
