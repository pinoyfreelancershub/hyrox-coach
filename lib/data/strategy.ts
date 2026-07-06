import { AthleteId } from "../types";

export interface StationStrategy {
  id: string;
  name: string;
  emoji: string;
  librarySlug: string;
  cocoShare: string;
  maxShare: string;
  /** Scheme chips written with athlete names; prefix decides highlight. */
  recommendedScheme: string[];
  coachingNotes: string;
  commonMistakes: string;
  heartRateAdvice: string;
  lead: AthleteId;
}

export const RACE_STATIONS: StationStrategy[] = [
  {
    id: "skierg",
    name: "SkiErg",
    emoji: "⛷️",
    librarySlug: "skierg",
    cocoShare: "40%",
    maxShare: "60%",
    recommendedScheme: ["Max 300m", "Coco 200m", "Max 300m", "Coco 200m"],
    coachingNotes:
      "Max leads — cardio machines are her strength. Long, controlled strokes. This is station 1: the race is NOT won here, but it can be lost here.",
    commonMistakes: "Going out at 90% because of adrenaline. Target 70% effort, conversational-ish.",
    heartRateAdvice: "Cap at ~80% max HR. If either of you is gasping leaving station 1, the whole race gets ugly.",
    lead: "max",
  },
  {
    id: "carry",
    name: "Farmers Carry",
    emoji: "🧳",
    librarySlug: "farmers-carry",
    cocoShare: "70%",
    maxShare: "30%",
    recommendedScheme: ["Coco: long first segment", "Max: short relief segment", "Coco: bring it home"],
    coachingNotes:
      "Coco's station. He takes the long shares; Max takes a planned relief segment in the middle so his grip never fully fails. Handoffs at pre-agreed points, not when someone drops.",
    commonMistakes: "Unplanned drops — every extra pick-up costs 5+ seconds and grip you'll want for later.",
    heartRateAdvice: "HR stays moderate here; the limiter is grip, not lungs. Walk fast, breathe steady.",
    lead: "coco",
  },
  {
    id: "row",
    name: "RowErg",
    emoji: "🚣",
    librarySlug: "rowerg",
    cocoShare: "40%",
    maxShare: "60%",
    recommendedScheme: ["Max 300m", "Coco 200m", "Max 300m", "Coco 200m"],
    coachingNotes:
      "Max's station. Coco uses his pulls to shake out his forearms after the carry. Legs drive every stroke — save the arms.",
    commonMistakes: "Rowing with arms after the carry has cooked the grip. Legs, legs, legs.",
    heartRateAdvice: "Active recovery station — aim for 75-80%. Long slide, full breaths.",
    lead: "max",
  },
  {
    id: "lunges",
    name: "Sandbag Lunges",
    emoji: "🎒",
    librarySlug: "sandbag-lunges",
    cocoShare: "65%",
    maxShare: "35%",
    recommendedScheme: ["Coco 20 steps", "Max 10 steps", "Repeat to finish"],
    coachingNotes:
      "Coco takes the bigger chunks. Agree the step counts NOW and never negotiate mid-race. Small steps, tall chest, knee touches every rep.",
    commonMistakes: "No-reps from missed knee touches, and doing one giant set to failure then losing a minute.",
    heartRateAdvice: "Legs will scream but HR is manageable — keep moving, the pain leaves when you hand off.",
    lead: "coco",
  },
  {
    id: "devils",
    name: "Devil Press",
    emoji: "😈",
    librarySlug: "devil-press",
    cocoShare: "60%",
    maxShare: "40%",
    recommendedScheme: ["Coco 6", "Max 4", "Coco 6", "Max 4", "…repeat"],
    coachingNotes:
      "Hardest station for both of you — respect it. Fixed rep scheme, robot pace, swap instantly. Hips throw the bell, not shoulders.",
    commonMistakes: "Fast first set, then standing bent-over sucking air. Even splits, no hero sets.",
    heartRateAdvice: "This WILL spike HR to ~90%. That's fine for short sets — the swap is your recovery.",
    lead: "coco",
  },
  {
    id: "stepovers",
    name: "Box Step Overs",
    emoji: "📦",
    librarySlug: "box-step-overs",
    cocoShare: "40%",
    maxShare: "60%",
    recommendedScheme: ["Max 15", "Coco 10", "Max 15", "Coco 10"],
    coachingNotes:
      "Max's best station — she shines here while Coco recovers for the bike + wall balls finish. Metronome pace, instant swaps.",
    commonMistakes: "Trying to jump/bounce to go faster — it costs more than it saves this late in the race.",
    heartRateAdvice: "Bring HR back to ~80%. This is the last chance to breathe before the finish.",
    lead: "max",
  },
  {
    id: "bike",
    name: "BikeErg",
    emoji: "🚴",
    librarySlug: "bikeerg",
    cocoShare: "45%",
    maxShare: "55%",
    recommendedScheme: ["Max: longer pulls", "Coco: steady shares at 7/10 effort"],
    coachingNotes:
      "Max leads. Coco rides at 7/10 max — every watt he saves is a wall ball he'll actually catch. Stay seated, smooth cadence.",
    commonMistakes: "Emptying the legs here. Wall balls with dead quads = no-rep city.",
    heartRateAdvice: "Hold 80-85%. If you can't speak a short sentence, back off.",
    lead: "max",
  },
  {
    id: "wallballs",
    name: "Wall Balls",
    emoji: "🏐",
    librarySlug: "wall-balls",
    cocoShare: "70% (~35 reps)",
    maxShare: "30% (~15 reps)",
    recommendedScheme: ["Coco 8", "Max 4", "Coco 8", "Max 4", "Coco 7", "Max 3", "Coco 6", "Max 2"],
    coachingNotes:
      "Coco's station, the team's finish. Descending sets keep quality high as fatigue builds. Instant swaps — the ball should barely stop moving. Depth every rep; a no-rep costs double.",
    commonMistakes: "Big opening set to failure, then 20-second breaks. Death by standing around.",
    heartRateAdvice: "Redline is allowed now — it's the last station. Empty the tank, the finish line is 10m away.",
    lead: "coco",
  },
];

export const MOTIVATIONAL_QUOTES = [
  "The race is won in the transitions.",
  "Slow is smooth. Smooth is fast.",
  "You don't have to be fast. You have to be relentless.",
  "Comfortable pace, uncomfortable consistency.",
  "The best pacing plan is the one you actually follow.",
  "Fitness is built on the days you didn't feel like it.",
  "Your partner is counting on your pace, not your ego.",
  "Race day is a victory lap for the training you already did.",
  "Breathe. Move. Repeat.",
  "No hero sets. Finish strong together.",
  "Every 400m is just four minutes of forward.",
  "Trust the plan — especially when it hurts.",
];
