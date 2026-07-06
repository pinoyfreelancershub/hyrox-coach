"use client";

import confetti from "canvas-confetti";

export function celebrate() {
  const defaults = { spread: 70, ticks: 120, gravity: 0.9, scalar: 1.05, zIndex: 200 };
  confetti({ ...defaults, particleCount: 90, origin: { x: 0.5, y: 0.65 } });
  setTimeout(() => confetti({ ...defaults, particleCount: 50, angle: 60, origin: { x: 0, y: 0.7 } }), 180);
  setTimeout(() => confetti({ ...defaults, particleCount: 50, angle: 120, origin: { x: 1, y: 0.7 } }), 320);
}
