export type Effort = "easy" | "moderate" | "hard";

export type AthleteId = "coco" | "max";

export interface WorkoutMetrics {
  difficulty: number; // 1-10
  energy: number; // 1-10
  breathing: number; // 1-10 (10 = very labored)
  legFatigue: number; // 1-10
  upperFatigue: number; // 1-10
  confidence: number; // 1-10
}

export interface MovementFeedback {
  running: Effort;
  wallBalls: Effort;
  devilPress: Effort;
  lunges: Effort;
}

export interface WorkoutLog {
  date: string; // YYYY-MM-DD
  workoutTitle: string;
  metrics: WorkoutMetrics;
  movements: MovementFeedback;
  partnerStruggled: boolean;
  notes?: string;
  completionPercent: number;
  loggedAt: number;
}

export interface ExerciseBlock {
  id: string;
  name: string;
  description: string;
  targetPace: string;
  targetRPE: string;
  rest: number; // seconds of rest after block, 0 = none
  tips: string[];
  librarySlug?: string;
}

export interface DayWorkout {
  title: string;
  focus: string;
  emoji: string;
  intent: string;
  blocks: ExerciseBlock[];
  adaptations: string[]; // human-readable notes on what the engine changed
  isRestDay: boolean;
}

export interface PersonalRecord {
  id: string;
  movement: string;
  value: string;
  date: string;
}

export interface RecoveryEntry {
  sleepHours: number;
  waterGlasses: number;
  soreness: number; // 1-10
}

export interface AppSettings {
  theme: "dark" | "light";
  sound: boolean;
  voice: boolean;
  units: "metric" | "imperial";
  raceDate: string; // YYYY-MM-DD
  /** Who is training on this device — null until chosen on first launch. */
  athlete: AthleteId | null;
}
