"use client";

import { useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardLabel } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/inputs";
import { useAppStore } from "@/store/useAppStore";
import { ATHLETES } from "@/lib/data/athletes";
import { AthleteId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Download, Upload, Trash2, Share } from "lucide-react";

export default function SettingsPage() {
  const store = useAppStore();
  const { settings, setSettings, resetAll, importData } = store;
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const exportJSON = () => {
    const data = JSON.stringify(
      {
        settings: store.settings,
        logs: store.logs,
        completions: store.completions,
        checklist: store.checklist,
        recovery: store.recovery,
        prs: store.prs,
      },
      null,
      2
    );
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `race-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Training log exported ✓");
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importData(String(reader.result));
      setMessage(ok ? "Backup restored ✓" : "Import failed — not a valid backup file");
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <PageHeader emoji="⚙️" title="Settings" subtitle="Make the app yours." />

      {message && (
        <Card className="mb-4 border-accent/30 bg-accent/10 py-3 text-center text-sm font-medium">{message}</Card>
      )}

      <Card className="mb-4">
        <CardLabel>Your Profile</CardLabel>
        <p className="mt-1 text-xs text-muted">
          Workouts, race splits and coaching notes adapt to whichever athlete you pick.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {(Object.keys(ATHLETES) as AthleteId[]).map((id) => {
            const a = ATHLETES[id];
            const active = settings.athlete === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setSettings({ athlete: id });
                  setMessage(`You're training as ${a.name} ${a.emoji}`);
                }}
                className={cn(
                  "flex flex-col items-center rounded-3xl border px-3 py-5 text-center transition-all",
                  active
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/10"
                    : "border-(--card-border) bg-(--card) opacity-70"
                )}
              >
                <span className="text-3xl">{a.emoji}</span>
                <span className={cn("mt-2 font-bold", active && "text-accent")}>{a.name}</span>
                <span className="mt-0.5 text-[10px] text-muted">{a.role}</span>
                {active && <span className="mt-2 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-accent-foreground">THAT&apos;S ME</span>}
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="mb-4">
        <CardLabel>Appearance & Feedback</CardLabel>
        <div className="mt-1 divide-y divide-(--card-border)">
          <Toggle
            label="Dark mode"
            description="Recommended — designed dark-first"
            checked={settings.theme === "dark"}
            onChange={(v) => setSettings({ theme: v ? "dark" : "light" })}
          />
          <Toggle label="Sound effects" description="Timer beeps and completion chimes" checked={settings.sound} onChange={(v) => setSettings({ sound: v })} />
          <Toggle label="Voice coaching" description="Spoken countdowns and cues" checked={settings.voice} onChange={(v) => setSettings({ voice: v })} />
          <Toggle
            label="Metric units"
            description="Meters and kilograms"
            checked={settings.units === "metric"}
            onChange={(v) => setSettings({ units: v ? "metric" : "imperial" })}
          />
        </div>
      </Card>

      <Card className="mb-4">
        <CardLabel>Race</CardLabel>
        <div className="mt-2 flex items-center justify-between py-2">
          <span className="text-[15px] font-medium">Race date</span>
          <input
            type="date"
            value={settings.raceDate}
            onChange={(e) => e.target.value && setSettings({ raceDate: e.target.value })}
            className="rounded-xl border border-(--card-border) bg-(--card) px-3 py-2 text-sm outline-none"
          />
        </div>
        <p className="text-xs text-muted">Change this to reuse the app for your next race.</p>
      </Card>

      <Card className="mb-4">
        <CardLabel>Install on iPhone</CardLabel>
        <ol className="mt-2 space-y-2 text-sm leading-relaxed text-foreground/85">
          <li className="flex gap-2">
            <span className="font-bold text-accent">1.</span>
            <span>
              Open this app in <b>Safari</b> on your iPhone (same Wi-Fi: use your computer&apos;s IP, e.g.
              http://192.168.x.x:3000)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-accent">2.</span>
            <span>
              Tap the <Share size={14} className="mb-0.5 inline" /> Share button
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-accent">3.</span>
            <span>
              Choose <b>Add to Home Screen</b>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-accent">4.</span>
            <span>
              Launch it from your home screen — it runs fullscreen and works offline after a production build
            </span>
          </li>
        </ol>
      </Card>

      <Card>
        <CardLabel>Data</CardLabel>
        <div className="mt-3 space-y-2">
          <Button variant="secondary" className="w-full" onClick={exportJSON}>
            <Download size={16} /> Export training log (JSON)
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Restore from backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleImport(e.target.files[0])}
          />
          {confirmReset ? (
            <div className="flex gap-2">
              <Button variant="secondary" className="flex-1" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  setMessage("All data reset");
                }}
              >
                Yes, erase everything
              </Button>
            </div>
          ) : (
            <Button variant="danger" className="w-full" onClick={() => setConfirmReset(true)}>
              <Trash2 size={16} /> Reset all data
            </Button>
          )}
        </div>
      </Card>

      <p className="mt-6 text-center text-xs text-muted">
        Hybrid Race Coach · all data stays on this device · no accounts, no tracking
      </p>
    </div>
  );
}
