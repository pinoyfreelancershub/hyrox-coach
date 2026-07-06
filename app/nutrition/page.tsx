"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { cn, todayKey } from "@/lib/utils";
import { Droplets } from "lucide-react";
import { haptic } from "@/lib/sound";

const PLAN = [
  {
    when: "Night before",
    emoji: "🌙",
    what: "Familiar carb-heavy dinner: pasta, rice, or potatoes with lean protein. Nothing new, nothing spicy. Big glass of water with electrolytes before bed.",
  },
  {
    when: "Breakfast (race -2h)",
    emoji: "🥣",
    what: "Oats + banana + honey, or toast with jam and a little peanut butter. 400-600ml water. Coffee if it's part of your normal routine.",
  },
  {
    when: "60 minutes before",
    emoji: "⏳",
    what: "Small top-up if hungry: half a banana or a few dates. Sip 200-300ml water with electrolytes. Stop eating solid food after this.",
  },
  {
    when: "30 minutes before",
    emoji: "🚦",
    what: "Last sips of fluid only (~150ml). Optional: half an energy gel if you've trained with them. Empty bladder, head to warm-up.",
  },
  {
    when: "During the race",
    emoji: "🏃",
    what: "For a ~40-60min duo effort: water at grabs if available, nothing more needed. If it's hot, a few sips between stations. Never try a new gel mid-race.",
  },
  {
    when: "After the race",
    emoji: "🏆",
    what: "Within 60min: carbs + protein (chocolate milk, recovery shake, or a proper meal). Rehydrate with electrolytes — aim for pale-yellow urine by evening. Then celebrate.",
  },
];

export default function NutritionPage() {
  const { recovery, setRecovery } = useAppStore();
  const today = todayKey();
  const glasses = recovery[today]?.waterGlasses ?? 0;

  return (
    <div>
      <PageHeader emoji="🍎" title="Nutrition" subtitle="Simple fueling. Nothing new on race day — ever." />

      <Card className="mb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardLabel>Hydration Today</CardLabel>
            <p className="mt-1 text-sm text-muted">Tap a glass — aim for 8+</p>
          </div>
          <Droplets className="text-sky-400" size={22} />
        </div>
        <div className="mt-4 flex justify-between gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <button
              key={i}
              onClick={() => {
                setRecovery(today, { waterGlasses: i + 1 === glasses ? i : i + 1 });
                haptic(10);
              }}
              aria-label={`Set water to ${i + 1} glasses`}
              className={cn(
                "flex h-11 flex-1 items-center justify-center rounded-xl text-lg transition-all",
                i < glasses ? "bg-sky-400/25 scale-100" : "bg-(--ring-track) opacity-50"
              )}
            >
              💧
            </button>
          ))}
        </div>
      </Card>

      <div className="space-y-3">
        {PLAN.map((p, i) => (
          <motion.div key={p.when} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card>
              <div className="flex items-center gap-2">
                <span className="text-xl">{p.emoji}</span>
                <h3 className="font-semibold">{p.when}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.what}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
