import { CAMERA_MOVES, type CameraMove } from "@/components/tools/video-prompt/state";
import { FRAMINGS, FRAMING_PHRASE, GOALS, GOAL_MOVES, LENS_PHRASE, MOVES, SCENES, SCENE_FIT, SPEEDS, SPEED_PHRASE, type Framing, type Goal, type Scene, type Speed } from "./data";

// Prompt phrases and move suggestions: templates and a ranked table, no model.

export const isMove = (v: string): v is CameraMove => (CAMERA_MOVES as readonly string[]).includes(v);
export const isSpeed = (v: string): v is Speed => (SPEEDS as readonly string[]).includes(v);
export const isFraming = (v: string): v is Framing => (FRAMINGS as readonly string[]).includes(v);
export const isGoal = (v: string): v is Goal => (GOALS as readonly string[]).includes(v);
export const isScene = (v: string): v is Scene => (SCENES as readonly string[]).includes(v);

export type ShotInput = { move: string; subject: string; speed: string; lens: string; start: string; end: string };
export const INTENSITIES = ["subtle", "standard", "dramatic"] as const;
export type Intensity = (typeof INTENSITIES)[number];

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// One ready prompt phrase: the move at the chosen intensity, then lens and
// framing. The subject is used as typed (it is not translated).
export function buildPhrase(input: ShotInput, intensity: Intensity = "standard"): string {
  const move = isMove(input.move) ? input.move : "dolly-in";
  const subject = input.subject.trim().replace(/[.\s]+$/, "") || "the subject";
  const speed = SPEED_PHRASE[isSpeed(input.speed) ? input.speed : "medium"];
  const parts = [upperFirst(MOVES[move].phrase[INTENSITIES.indexOf(intensity)].replaceAll("{s}", subject).replaceAll("{v}", speed))];
  if (LENS_PHRASE[input.lens]) parts.push(LENS_PHRASE[input.lens]);
  const start = isFraming(input.start) ? FRAMING_PHRASE[input.start] : "";
  const end = isFraming(input.end) ? FRAMING_PHRASE[input.end] : "";
  if (start && end) parts.push(`The shot starts on ${start} and ends on ${end}.`);
  else if (start) parts.push(`The shot starts on ${start}.`);
  else if (end) parts.push(`The shot ends on ${end}.`);
  parts.push("One continuous shot, no cuts.");
  return parts.join(" ");
}

export const buildVariants = (input: ShotInput) => INTENSITIES.map((intensity) => ({ intensity, text: buildPhrase(input, intensity) }));

// Three moves for a goal in a kind of scene: the goal's own ranking, with the
// moves the scene favours first and the ones that rarely suit it last.
export function suggest(goal: string, scene: string) {
  const g: Goal = isGoal(goal) ? goal : "reveal-scale";
  const s: Scene = isScene(scene) ? scene : "architecture";
  const { prefer, avoid } = SCENE_FIT[s];
  const rank = (move: CameraMove) => (prefer.includes(move) ? 0 : avoid.includes(move) ? 2 : 1);
  return GOAL_MOVES[g]
    .map((item, order) => ({ ...item, order, rank: rank(item.move) }))
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .slice(0, 3)
    .map(({ move, why, rank: r }) => ({ move, why, fits: r === 0 }));
}
