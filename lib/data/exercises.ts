export interface LibraryExercise {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  technique: string[];
  mistakes: string[];
  scaling: string[];
  muscles: string[];
  raceStrategy: string;
}

export const EXERCISE_LIBRARY: LibraryExercise[] = [
  {
    slug: "run-400",
    name: "400m Run",
    emoji: "🏃",
    description:
      "The connective tissue of the race — you run 400m between every station, 8 times total (3.2km of running).",
    technique: [
      "Land midfoot under your hips, not out in front",
      "Short, quick steps (~170-180 cadence) beat long strides when fatigued",
      "Relax shoulders and jaw — tension costs oxygen",
      "Breathe rhythmically: 2 steps in, 2 steps out at race pace",
    ],
    mistakes: [
      "Sprinting the first run and paying for it at station 3",
      "Stopping completely to walk instead of shuffling",
      "Holding breath coming off stations",
    ],
    scaling: ["Slow the pace — never the distance", "Run/walk intervals 60s/30s if needed"],
    muscles: ["Quads", "Hamstrings", "Calves", "Hip flexors"],
    raceStrategy:
      "Use the first 100m of each run to recover from the station — deliberately slow, then settle into your comfortable pace. Never race the runs; they're moving recovery.",
  },
  {
    slug: "skierg",
    name: "SkiErg",
    emoji: "⛷️",
    description: "Full-body pull on the ski ergometer. First station — resist the adrenaline.",
    technique: [
      "Drive with your lats and core, not just arms",
      "Hinge at hips and crunch down as you pull",
      "Long strokes at moderate rate beat frantic short pulls",
      "Keep damper at 5-6 — high damper burns arms out",
    ],
    mistakes: ["Pulling with arms only", "Going out too hot on station 1", "Standing too upright"],
    scaling: ["Lower damper", "Shorter, more frequent partner swaps"],
    muscles: ["Lats", "Triceps", "Core", "Hamstrings"],
    raceStrategy:
      "Max's strength — she takes the longer shares. Swap every 250m so nobody redlines. This is where you set the tone: controlled, not heroic.",
  },
  {
    slug: "farmers-carry",
    name: "Farmers Carry",
    emoji: "🧳",
    description: "Carry heavy kettlebells for distance. Grip and posture under fatigue.",
    technique: [
      "Chest proud, shoulders packed down and back",
      "Squeeze handles hard — a loose grip fails faster",
      "Quick, short steps; don't overstride",
      "Breathe steadily — don't hold your breath",
    ],
    mistakes: ["Letting shoulders round forward", "Setting bells down without a plan", "Walking too slowly"],
    scaling: ["Split the carry into planned segments with 5s reset", "Use chalk if allowed"],
    muscles: ["Grip/forearms", "Traps", "Core", "Glutes"],
    raceStrategy:
      "Coco's station — he takes the heavy shares and the longer distance. Max jogs alongside ready to take over the moment his grip starts to slip. Planned handoffs beat forced drops.",
  },
  {
    slug: "rowerg",
    name: "RowErg",
    emoji: "🚣",
    description: "Rowing ergometer. The best station to actively recover on — if you row smart.",
    technique: [
      "Sequence: legs → hips → arms, then arms → hips → legs",
      "Drive rate ~24-28 spm; power from legs not arms",
      "Full recovery slide — rushing the slide wastes energy",
      "Strap in fast, swap fast",
    ],
    mistakes: ["Rowing with arms and back only", "Rate too high with weak strokes", "Slow transitions"],
    scaling: ["Lower target split by 5-10s", "Swap every 250m instead of 500m"],
    muscles: ["Quads", "Glutes", "Lats", "Core"],
    raceStrategy:
      "Max's playground. She pulls the bigger shares while Coco shakes out his grip from the carry. Keep strokes long and honest — this is a breathing station.",
  },
  {
    slug: "sandbag-lunges",
    name: "Sandbag Lunges",
    emoji: "🎒",
    description: "Walking lunges with a sandbag on your shoulders. The quad-killer before the back half.",
    technique: [
      "Bag high on shoulders/traps, chest tall",
      "Back knee kisses the ground every rep — no-reps hurt more",
      "Push through the front heel, use glutes not just quads",
      "Small consistent steps beat huge lunges",
    ],
    mistakes: ["Leaning forward under the bag", "Steps too long → stuck at the bottom", "No breathing rhythm"],
    scaling: ["Shorter segments with planned bag-downs", "Step-through lunges to keep momentum"],
    muscles: ["Quads", "Glutes", "Hamstrings", "Core"],
    raceStrategy:
      "Coco carries more of this one. Chunk it: agree on step counts before the race (Coco 20 steps, Max 10). Never go to failure — hand off one segment early.",
  },
  {
    slug: "devil-press",
    name: "Alternating Single DB Devil Press",
    emoji: "😈",
    description:
      "Burpee + single-dumbbell snatch-over in one movement, alternating arms. The biggest heart-rate spike in the race.",
    technique: [
      "Use hips to swing the bell overhead — it's a snatch, not a strict press",
      "Step back and step in on the burpee to save your lungs",
      "Lock out overhead with biceps by ear, then drop smoothly",
      "Find a robot pace: same tempo every rep",
    ],
    mistakes: ["Muscling the DB with the shoulder", "Sprinting sets then standing hands-on-knees", "Chicken-winging the lockout"],
    scaling: ["Step-back burpee", "Lighter DB", "Sets of 3-5 with 5-breath swaps"],
    muscles: ["Full body", "Shoulders", "Hips", "Lungs"],
    raceStrategy:
      "Both athletes find this hard — go in with a strict rep scheme (Coco 6, Max 4, repeat) and stick to it no matter what. Slow and unbroken-ish beats fast and broken.",
  },
  {
    slug: "box-step-overs",
    name: "Box Step Overs",
    emoji: "📦",
    description: "Step up and over the box. Relentless rhythm station.",
    technique: [
      "Full foot on the box, drive through the heel",
      "Stand tall at the top — hips fully open",
      "Alternate lead legs to share the load",
      "Set a metronome pace you can hold forever",
    ],
    mistakes: ["Bouncing on the toes", "Not alternating legs", "Going too fast early"],
    scaling: ["Lower box", "Hands on knee for assistance"],
    muscles: ["Quads", "Glutes", "Calves"],
    raceStrategy:
      "Max's best station — she takes the longer shares while Coco breathes before the bike. Keep transitions instant: one steps in as the other steps out.",
  },
  {
    slug: "bikeerg",
    name: "BikeErg",
    emoji: "🚴",
    description: "Bike ergometer. Last cardio station — manage it so your legs still work for wall balls.",
    technique: [
      "Smooth circles — pull up as well as push down",
      "Damper moderate, cadence 75-90 rpm",
      "Stay seated; standing wastes energy",
      "Drink here if you need to",
    ],
    mistakes: ["Mashing a huge gear", "Emptying the tank before wall balls", "Slow saddle swaps"],
    scaling: ["Lower damper", "More frequent swaps"],
    muscles: ["Quads", "Hamstrings", "Calves"],
    raceStrategy:
      "Max leads with bigger shares. Coco keeps his effort at 7/10 max — everything saved here gets spent on wall balls, where the race is won or lost.",
  },
  {
    slug: "wall-balls",
    name: "Wall Balls",
    emoji: "🏐",
    description:
      "Squat and throw a medicine ball to a target. The final boss — everything hurts and accuracy still matters.",
    technique: [
      "Catch the ball high and ride it down into the squat",
      "Hips below parallel every rep — no-reps are soul-destroying",
      "Throw from the legs; arms only guide",
      "Eyes on the target, ball slightly above eyeline on the catch",
      "Breathe out on every throw",
    ],
    mistakes: ["Short squats → no-reps", "Catching low and getting buried", "Big sets to failure then long breaks"],
    scaling: ["Lighter ball in training", "Sets of 5 with 3-breath swaps", "Squat therapy: pause squats facing wall"],
    muscles: ["Quads", "Glutes", "Shoulders", "Core"],
    raceStrategy:
      "Coco takes the bigger sets (~35 reps to Max's ~15). Plan: short sets, instant swaps, zero standing around. The clock only stops when the last ball hits the target — keep the ball moving.",
  },
];

export function getExercise(slug: string): LibraryExercise | undefined {
  return EXERCISE_LIBRARY.find((e) => e.slug === slug);
}
