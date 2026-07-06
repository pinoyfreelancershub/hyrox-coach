import { AthleteId, DayWorkout, ExerciseBlock, WorkoutLog } from "./types";
import { getPerspective } from "./data/athletes";

/**
 * Adaptive workout engine.
 *
 * Baseline plan is keyed to day-of-week (final race week template) and
 * personalized to the selected athlete (Coco = strength lead, Max = cardio
 * lead), then modified by the most recent workout log:
 *  - energy < 5            → whole day becomes recovery
 *  - running difficulty>8  → run volume cut ~20%
 *  - wall balls "hard"     → extra wall-ball technique block
 *  - lunges "hard"         → lunge volume trimmed, technique cue added
 *  - devil press "hard"    → devil press broken into smaller sets
 *  - high soreness (leg or upper fatigue ≥ 8) → overall volume reduced
 *  - partner struggled     → workload notes shift toward you
 */

function block(
  id: string,
  name: string,
  description: string,
  targetPace: string,
  targetRPE: string,
  rest: number,
  tips: string[],
  librarySlug?: string
): ExerciseBlock {
  return { id, name, description, targetPace, targetRPE, rest, tips, librarySlug };
}

function scaleRuns(blocks: ExerciseBlock[], factor: number): ExerciseBlock[] {
  return blocks.map((b) => {
    if (!/run/i.test(b.name)) return b;
    const desc = b.description.replace(/(\d+)\s*m\b/g, (_, m) => {
      const scaled = Math.round((parseInt(m, 10) * factor) / 50) * 50;
      return `${Math.max(scaled, 100)}m`;
    });
    return { ...b, description: desc };
  });
}

const RECOVERY_DAY: DayWorkout = {
  title: "Active Recovery",
  focus: "Restore & absorb",
  emoji: "🧘",
  intent:
    "Low-intensity movement to flush the legs and calm the nervous system. Fitness is built when you recover, not when you bury yourself.",
  isRestDay: false,
  adaptations: [],
  blocks: [
    block(
      "rec-walk",
      "Easy Walk or Spin",
      "20 minutes of easy walking, cycling, or rowing. Truly easy — nose-breathing pace.",
      "Conversational",
      "RPE 2-3",
      0,
      ["If you can't hold a conversation, slow down", "Outside beats indoors for headspace"]
    ),
    block(
      "rec-mob",
      "Mobility Flow",
      "10 minutes: 90/90 hip switches ×10, couch stretch 1min/side, thoracic rotations ×10/side, deep squat hold 2×30s.",
      "Slow & controlled",
      "RPE 2",
      0,
      ["Breathe into every stretch", "No bouncing — long holds"]
    ),
    block(
      "rec-roll",
      "Foam Roll",
      "5 minutes: quads, glutes, calves, lats. 45-60s per area.",
      "Slow passes",
      "RPE 1",
      0,
      ["Pause on tender spots for 20-30s", "Keep breathing — don't brace"]
    ),
  ],
};

const REST_DAY: DayWorkout = {
  title: "Full Rest",
  focus: "Do nothing. Seriously.",
  emoji: "😴",
  intent:
    "Complete rest before race day. Hydrate, eat carbs, sleep 8+ hours, stay off your feet. The hay is in the barn.",
  isRestDay: true,
  adaptations: [],
  blocks: [
    block(
      "rest-1",
      "Rest & Hydrate",
      "No training. Drink water with electrolytes through the day, eat familiar carb-rich meals, lay out race kit tonight.",
      "—",
      "RPE 0",
      0,
      ["Light 10-min walk is fine if you feel restless", "In bed early — sleep is your last supplement"]
    ),
  ],
};

function baselineForDay(dow: number, athlete: AthleteId): DayWorkout {
  const isCoco = athlete === "coco";
  switch (dow) {
    case 0: // Sunday — movement practice
      return {
        title: "Movement Practice",
        focus: "Technique under low fatigue",
        emoji: "🎯",
        intent: isCoco
          ? "Groove the movements that cost you the most on race day — wall balls, devil press, lunges — while fresh. Quality over quantity."
          : "Groove the movements that scare you most — wall balls, devil press, lunges — with light loads and perfect form. Quality over quantity.",
        isRestDay: false,
        adaptations: [],
        blocks: [
          block("sun-run", "Easy Run Primer", "3 × 400m at relaxed race shuffle, 60s walk between.", "Race pace minus 10%", "RPE 4", 60, ["Practice the first-100m-easy habit", "Nasal breathing on the walks"], "run-400"),
          block(
            "sun-wb",
            "Wall Ball Technique",
            isCoco
              ? "5 × 8 wall balls, perfect depth, 45s rest. Film one set if you can."
              : "5 × 5 wall balls with a light ball, perfect depth, 60s rest. Film one set if you can.",
            isCoco ? "Steady, unbroken 8s" : "Crisp, unbroken 5s",
            "RPE 5",
            isCoco ? 45 : 60,
            ["Catch high, ride it down", "Exhale on every throw", "Hips below parallel — every rep"],
            "wall-balls"
          ),
          block(
            "sun-dp",
            "Devil Press Skill",
            "4 × 5 alternating single-DB devil press, light-moderate DB, 60s rest.",
            "Robot pace — same tempo each rep",
            "RPE 5",
            60,
            ["Hips launch the bell, arms just guide", "Step back, step in on the burpee"],
            "devil-press"
          ),
          block(
            "sun-lunge",
            "Lunge Patterning",
            isCoco
              ? "3 × 12 walking lunges with light sandbag or bodyweight, 60s rest."
              : "3 × 10 bodyweight walking lunges, 60s rest. Add a light bag only if every rep is perfect.",
            "Small consistent steps",
            "RPE 4",
            60,
            ["Knee kisses the floor every rep", "Chest tall — don't fold under the bag"],
            "sandbag-lunges"
          ),
          block(
            "sun-core",
            "Finisher: Carry + Core",
            isCoco
              ? "3 rounds: 30m heavy farmers carry + 30s plank, 60s rest."
              : "3 rounds: 20m light-moderate farmers carry + 30s plank, 60s rest. Building carry confidence, not testing it.",
            "Unbroken carries",
            "RPE 5",
            60,
            ["Squeeze the handles hard", "Pack shoulders down and back"],
            "farmers-carry"
          ),
        ],
      };
    case 1: // Monday — aerobic recovery
      return {
        title: "Aerobic Recovery",
        focus: "Easy engine work",
        emoji: "🫁",
        intent: isCoco
          ? "Flush Sunday's work and add cheap aerobic volume. Everything today is deliberately easy — this is a discipline test, not a fitness test. Running endurance is your weak spot; easy volume is how it grows."
          : "Flush Sunday's work with your favorite kind of training — machines. Keep it honestly easy; the discipline is in NOT pushing your best stations.",
        isRestDay: false,
        adaptations: [],
        blocks: [
          block(
            "mon-cardio",
            "Zone 2 Machine Mix",
            "24 minutes easy: 8min row, 8min bike, 8min ski (or any two). Conversation pace throughout.",
            "Zone 2 — can speak full sentences",
            "RPE 3-4",
            0,
            ["Swap machines to mimic race variety", "If HR drifts up, back off"],
            "rowerg"
          ),
          block("mon-run", "Aerobic Run", "2 × 800m easy with 90s walk between.", "Comfortable — 60-70% effort", "RPE 4", 90, ["This should feel almost too easy", "Focus on relaxed shoulders"], "run-400"),
          block("mon-stretch", "Cooldown Stretch", "8 minutes: couch stretch, pigeon, calf stretch, doorway pec stretch. 1min each side.", "Slow", "RPE 1", 0, ["Long exhales", "Legs up the wall for 2min to finish"]),
        ],
      };
    case 2: // Tuesday — race simulation
      return {
        title: "Race Simulation",
        focus: "Full dress rehearsal",
        emoji: "🏁",
        intent:
          "Half-scale race with your partner if possible. Practice pacing, transitions, and rep schemes exactly as planned for Saturday.",
        isRestDay: false,
        adaptations: [],
        blocks: [
          block("tue-r1", "Run 400m", "Race shuffle. First 100m deliberately easy.", "Target race pace", "RPE 6", 0, ["Settle in — don't race the run"], "run-400"),
          block(
            "tue-ski",
            "SkiErg 500m (split)",
            isCoco
              ? "Split per race plan: Max 300m, you 200m. Solo? Do 500m at 70%."
              : "Split per race plan: you lead with 300m, Coco 200m. Solo? Do 500m at 70%.",
            "70% effort",
            "RPE 6",
            0,
            ["Long strokes, lats not arms"],
            "skierg"
          ),
          block("tue-r2", "Run 400m", "Hold the same pace as run 1 — no faster.", "Target race pace", "RPE 6", 0, ["Even splits win"], "run-400"),
          block(
            "tue-carry",
            "Farmers Carry 100m",
            isCoco
              ? "You take the long shares. Practice your planned handoff point with Max."
              : "Practice your planned relief segment: take the middle 30m so Coco's grip survives. Rehearse fast pickups.",
            "Brisk walk, unbroken segments",
            "RPE 6",
            0,
            ["Planned handoffs, never drops"],
            "farmers-carry"
          ),
          block("tue-r3", "Run 400m", "Shake out the grip as you run.", "Target race pace", "RPE 6", 0, ["Relax hands and shoulders"], "run-400"),
          block(
            "tue-dp",
            "Devil Press 20 (split Coco 6 / Max 4)",
            "Race scheme: Coco 6, Max 4, repeat. Solo? 5×4 with 3-breath rests.",
            "Robot pace",
            "RPE 7",
            0,
            ["Stick to the scheme NO MATTER WHAT"],
            "devil-press"
          ),
          block("tue-r4", "Run 400m", "The hardest run of the session. Hold pace.", "Target race pace", "RPE 7", 0, ["Short quick steps when tired"], "run-400"),
          block(
            "tue-wb",
            "Wall Balls 30 (split Coco 8 / Max 4)",
            "Race scheme: descending sets, instant swaps. Solo? 8-7-6-5-4 with 3 breaths between.",
            "Short sets, zero standing",
            "RPE 8",
            0,
            ["Depth every rep", "The ball barely stops moving"],
            "wall-balls"
          ),
          block("tue-cool", "Cooldown", "5min easy walk + 5min stretch.", "Easy", "RPE 2", 0, ["Log this session honestly — the app adapts from it"]),
        ],
      };
    case 3: // Wednesday — recovery
      return { ...RECOVERY_DAY, title: "Midweek Recovery", adaptations: [] };
    case 4: // Thursday — sharpener
      return {
        title: "Race Sharpener",
        focus: "Short, crisp, confident",
        emoji: "⚡",
        intent:
          "Touch every movement briefly at race intensity, then stop. You should finish feeling springy and wanting more — that feeling is the point.",
        isRestDay: false,
        adaptations: [],
        blocks: [
          block("thu-run", "Strides", "4 × 200m at race pace with full recovery walks.", "Race pace, relaxed", "RPE 5", 90, ["Fast but never straining", "Rehearse your breathing rhythm"], "run-400"),
          block(
            "thu-circuit",
            "Race Touch Circuit",
            isCoco
              ? "1 round, race pace, generous rest between: 250m ski or row, 10 wall balls, 6 devil press, 10 lunges, 10 step overs."
              : "1 round, race pace, generous rest between: 250m row (your station — enjoy it), 5 light wall balls, 4 devil press, 8 lunges, 15 step overs.",
            "Exactly race effort — no more",
            "RPE 6",
            120,
            ["This is rehearsal, not training", "Nail the technique cues one last time"],
            "wall-balls"
          ),
          block("thu-mob", "Prime & Stretch", "8 minutes easy mobility: hips, ankles, shoulders.", "Gentle", "RPE 2", 0, ["Visualize the race while you stretch", "Early night tonight"]),
        ],
      };
    case 5: // Friday — rest
      return { ...REST_DAY, adaptations: [] };
    case 6: // Saturday — race day
      return {
        title: "RACE DAY",
        focus: "Execute the plan. Enjoy it.",
        emoji: "🏆",
        intent:
          "Everything is done. Arrive early, warm up properly, trust the splits, and finish smiling with your partner. Check the Race Day screen for your checklist and timeline.",
        isRestDay: false,
        adaptations: [],
        blocks: [
          block("race-warm", "Race Warm-up", "Use the 20-minute warm-up from the Warm-up screen, finishing ~15min before start.", "Build to race pace briefly", "RPE up to 6", 0, ["Warm, not tired", "Last sips of fluid 20min out"]),
          block("race-go", "The Race", "8 × 400m runs + 8 stations with your partner. First run EASY. Stick to every planned split.", "The plan. Nothing but the plan.", "Finish comfortably", 0, ["First 100m of every run is recovery", "No hero sets", "Smile at the finish line"]),
        ],
      };
    default:
      return RECOVERY_DAY;
  }
}

export function generateWorkout(date: Date, lastLog: WorkoutLog | null, athleteId: AthleteId | null): DayWorkout {
  const dow = date.getDay();
  const { you, partner } = getPerspective(athleteId);
  const workout = baselineForDay(dow, you.id);
  const adaptations: string[] = [];

  if (!lastLog || workout.isRestDay || dow === 6) {
    return { ...workout, adaptations };
  }

  // Energy < 5 → force recovery day
  if (lastLog.metrics.energy < 5) {
    return {
      ...RECOVERY_DAY,
      title: "Coach Override: Recovery",
      adaptations: [
        `Yesterday's energy was ${lastLog.metrics.energy}/10 — today is now a recovery day. Rebuilding beats digging the hole deeper.`,
      ],
    };
  }

  let blocks = [...workout.blocks];

  // Running too hard → cut run volume 20%
  if (lastLog.movements.running === "hard" || lastLog.metrics.difficulty > 8) {
    blocks = scaleRuns(blocks, 0.8);
    adaptations.push("Run volume reduced 20% — running felt hard last session.");
  }

  // High soreness → reduce overall volume
  const sore = Math.max(lastLog.metrics.legFatigue, lastLog.metrics.upperFatigue);
  if (sore >= 8) {
    blocks = blocks.map((b) => ({
      ...b,
      description: b.description + " (Reduced: do ~25% less volume today — soreness is high.)",
    }));
    adaptations.push(`Soreness flagged at ${sore}/10 — overall volume trimmed ~25%.`);
  }

  // Wall balls hard → add technique block
  if (lastLog.movements.wallBalls === "hard") {
    blocks.push(
      block(
        "adapt-wb",
        "Extra: Wall Ball Technique",
        "4 × 6 wall balls, light ball, perfect depth and catch position. 60s rest. Quality only.",
        "Slow and perfect",
        "RPE 4",
        60,
        ["Catch high, ride down", "Pause 1s in the bottom on the last rep of each set"],
        "wall-balls"
      )
    );
    adaptations.push("Wall balls felt hard — added a light technique block.");
  }

  // Devil press hard → smaller sets cue
  if (lastLog.movements.devilPress === "hard") {
    blocks = blocks.map((b) =>
      /devil/i.test(b.name)
        ? { ...b, description: b.description + " (Adapted: break into sets of 3 with 3 breaths between.)" }
        : b
    );
    adaptations.push("Devil press felt hard — sets broken smaller with fixed rest.");
  }

  // Lunges hard → trim + cue
  if (lastLog.movements.lunges === "hard") {
    blocks = blocks.map((b) =>
      /lunge/i.test(b.name)
        ? { ...b, description: b.description + " (Adapted: bodyweight only today, focus on knee-touch depth.)" }
        : b
    );
    adaptations.push("Lunges felt hard — load removed, pattern quality prioritized.");
  }

  // Partner struggled → shift workload
  if (lastLog.partnerStruggled) {
    adaptations.push(
      `${partner.name} struggled last session — race splits shift ~10% toward ${you.name} on shared stations. Check the Strategy screen.`
    );
  }

  return { ...workout, blocks, adaptations };
}

export const WARMUPS: Record<5 | 10 | 20, { title: string; steps: { name: string; duration: string; detail: string }[] }> = {
  5: {
    title: "5-Minute Express",
    steps: [
      { name: "Jog in place / easy shuttle", duration: "90s", detail: "Gradually raise heart rate, loose arms." },
      { name: "Leg swings + arm circles", duration: "60s", detail: "10 each direction, each side." },
      { name: "Air squats + lunges", duration: "90s", detail: "10 squats, 6 lunges/side, smooth tempo." },
      { name: "Fast strides", duration: "60s", detail: "2 × 15s pickups to race pace." },
    ],
  },
  10: {
    title: "10-Minute Standard",
    steps: [
      { name: "Easy cardio", duration: "3min", detail: "Jog, row, or bike at conversation pace." },
      { name: "Dynamic mobility", duration: "2min", detail: "Leg swings, hip circles, walkouts to plank." },
      { name: "Movement prep", duration: "3min", detail: "10 air squats, 8 lunges, 5 burpees, 5 light wall balls." },
      { name: "Race-pace touches", duration: "2min", detail: "2 × 30s at race effort with 30s rest." },
    ],
  },
  20: {
    title: "20-Minute Race Warm-up",
    steps: [
      { name: "Easy cardio build", duration: "6min", detail: "Start very easy, finish at moderate. Mix ski/row/jog." },
      { name: "Full dynamic mobility", duration: "4min", detail: "Hips, ankles, T-spine, shoulders. Walkouts, 90/90s, leg swings." },
      { name: "Movement rehearsal", duration: "5min", detail: "8 wall balls, 5 devil press, 10 lunges, 10 step overs — light and crisp." },
      { name: "Race-pace efforts", duration: "3min", detail: "2 × 45s at race effort, full recovery between." },
      { name: "Reset", duration: "2min", detail: "Easy walk, shake out, final sips of fluid. To the start line calm." },
    ],
  },
};
