"use client";

import { cn } from "@/lib/utils";
import { Effort } from "@/lib/types";

export function SliderRow({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
  lowHint,
  highHint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  lowHint?: string;
  highHint?: string;
}) {
  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-lg font-bold text-accent tabular-nums">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
        aria-label={label}
      />
      {(lowHint || highHint) && (
        <div className="mt-1 flex justify-between text-[10px] text-muted">
          <span>{lowHint}</span>
          <span>{highHint}</span>
        </div>
      )}
    </div>
  );
}

const EFFORTS: Effort[] = ["easy", "moderate", "hard"];

export function EffortPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Effort;
  onChange: (v: Effort) => void;
}) {
  return (
    <div className="py-3">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2 grid grid-cols-3 gap-1 rounded-2xl bg-(--ring-track) p-1">
        {EFFORTS.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => onChange(e)}
            className={cn(
              "rounded-xl py-2 text-sm font-medium capitalize transition-all",
              value === e ? "bg-accent text-accent-foreground shadow" : "text-muted"
            )}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
  description,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between py-3.5 text-left"
    >
      <span>
        <span className="block text-[15px] font-medium">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
      </span>
      <span
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked ? "bg-accent" : "bg-(--ring-track)"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-0.5"
          )}
        />
      </span>
    </button>
  );
}
