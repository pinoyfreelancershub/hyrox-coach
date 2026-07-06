"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  BookOpen,
  Flag,
  Flame,
  Apple,
  HeartPulse,
  Settings,
  Trophy,
  ChevronRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";

const ITEMS = [
  { href: "/partner", label: "Partner", desc: "Assignments & shared strategy", icon: Users },
  { href: "/stats", label: "Statistics", desc: "Trends, volume & consistency", icon: BarChart3 },
  { href: "/library", label: "Exercise Library", desc: "Technique for every movement", icon: BookOpen },
  { href: "/race-day", label: "Race Day", desc: "Checklist, timeline & countdown", icon: Flag },
  { href: "/warmup", label: "Warm-up Generator", desc: "5, 10 or 20-minute prep", icon: Flame },
  { href: "/nutrition", label: "Nutrition", desc: "Fueling before, during & after", icon: Apple },
  { href: "/recovery", label: "Recovery", desc: "Sleep, water, mobility & score", icon: HeartPulse },
  { href: "/records", label: "Records & Calculators", desc: "PRs, pace & finish estimator", icon: Trophy },
  { href: "/settings", label: "Settings", desc: "Profile, theme, sound & data", icon: Settings },
];

export default function MorePage() {
  return (
    <div>
      <PageHeader emoji="🧰" title="Toolkit" subtitle="Everything else in your race prep arsenal." />
      <div className="space-y-3">
        {ITEMS.map((item, i) => (
          <motion.div key={item.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Link href={item.href}>
              <Card className="flex items-center gap-4 py-4 transition-colors hover:border-accent/30">
                <div className="rounded-2xl bg-accent/12 p-2.5 text-accent">
                  <item.icon size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold leading-tight">{item.label}</h3>
                  <p className="mt-0.5 text-xs text-muted">{item.desc}</p>
                </div>
                <ChevronRight size={16} className="text-muted" />
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
