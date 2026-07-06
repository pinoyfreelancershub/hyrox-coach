"use client";

/** WebAudio beeps + speech synthesis for timer cues. Fails silently everywhere. */

let ctx: AudioContext | null = null;

function audioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function beep(freq = 880, durationMs = 120, volume = 0.15) {
  const ac = audioCtx();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.value = volume;
    osc.connect(gain).connect(ac.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + durationMs / 1000);
    osc.stop(ac.currentTime + durationMs / 1000);
  } catch {
    // no-op
  }
}

export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // no-op
  }
}

export function haptic(pattern: number | number[] = 10) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // no-op
    }
  }
}

export function timerTick(secondsLeft: number, sound: boolean, voice: boolean) {
  if (secondsLeft <= 0) {
    if (sound) beep(1320, 400, 0.2);
    if (voice) speak("Time");
    haptic([60, 40, 60]);
  } else if (secondsLeft <= 3) {
    if (sound) beep(880, 120);
    if (voice) speak(String(secondsLeft));
    haptic(20);
  } else if (secondsLeft === 10 && voice) {
    speak("10 seconds");
  }
}
