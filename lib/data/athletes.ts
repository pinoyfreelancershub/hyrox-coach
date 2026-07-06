import { AthleteId } from "../types";

export interface AthleteProfile {
  id: AthleteId;
  name: string;
  emoji: string;
  role: string;
  tagline: string;
  strengths: string[];
  weaknesses: string[];
  responsibilities: string[];
  week: { day: string; focus: string; detail: string }[];
}

export const ATHLETES: Record<AthleteId, AthleteProfile> = {
  coco: {
    id: "coco",
    name: "Coco",
    emoji: "🏋️‍♂️",
    role: "The Engine Room",
    tagline: "Stronger athlete — owns the heavy stations",
    strengths: ["Stronger athlete, comfortable lifting", "Can run 400m continuously", "Heavy carries"],
    weaknesses: ["Running endurance", "Wall balls", "Devil press", "Lunges"],
    responsibilities: ["Heavy farmers carries", "Bigger lunge shares", "More devil presses", "More wall balls (~70%)"],
    week: [
      { day: "Sunday", focus: "Movement practice", detail: "Wall balls, devil press and lunges under low fatigue — grooving the expensive movements." },
      { day: "Monday", focus: "Aerobic recovery", detail: "Zone 2 machines + easy 800s. Building the run endurance that's his weak spot." },
      { day: "Tuesday", focus: "Race simulation (together)", detail: "Half-scale race rehearsal — pacing, transitions and rep schemes at race effort." },
      { day: "Wednesday", focus: "Recovery", detail: "Easy walk, mobility, foam rolling." },
      { day: "Thursday", focus: "Sharpener", detail: "Strides + one crisp race-pace circuit. Finish springy." },
      { day: "Friday", focus: "Full rest", detail: "Hydrate, carbs, sleep. Kit ready." },
      { day: "Saturday", focus: "RACE DAY", detail: "Execute the plan together. 🏆" },
    ],
  },
  max: {
    id: "max",
    name: "Max",
    emoji: "🚴‍♀️",
    role: "The Pacer",
    tagline: "Cardio machine specialist — sets the rhythm",
    strengths: ["Cardio machines (ski, row, bike)", "Box step overs", "Steady pacing"],
    weaknesses: ["Heavy carries", "Devil press", "Lunges", "Wall balls"],
    responsibilities: ["Leads SkiErg, RowErg & BikeErg", "Bigger step-over shares", "Relief segments on carries", "Short sharp wall ball sets (~30%)"],
    week: [
      { day: "Sunday", focus: "Movement practice", detail: "Light wall balls (sets of 5), devil press technique with a light DB, short lunge segments. Quality only." },
      { day: "Monday", focus: "Aerobic strength", detail: "Her engine day: 30min easy machine mix. Plus 3×20m light farmers carry to build carry confidence gently." },
      { day: "Tuesday", focus: "Race simulation (together)", detail: "Full rehearsal with Coco — practice every swap and rep scheme at race pace." },
      { day: "Wednesday", focus: "Recovery", detail: "Easy walk + mobility." },
      { day: "Thursday", focus: "Sharpener", detail: "Short race-pace touches: 250m row, 10 step overs, 5 light devil press, 5 wall balls. Finish fresh." },
      { day: "Friday", focus: "Full rest", detail: "Hydrate, carbs, sleep. Kit ready." },
      { day: "Saturday", focus: "RACE DAY", detail: "Execute the plan together. 🏆" },
    ],
  },
};

/** Perspective helper: who am I, who is my partner. Defaults to Coco until chosen. */
export function getPerspective(id: AthleteId | null | undefined) {
  const you = ATHLETES[id ?? "coco"];
  const partner = ATHLETES[you.id === "coco" ? "max" : "coco"];
  return { you, partner, chosen: id != null };
}
