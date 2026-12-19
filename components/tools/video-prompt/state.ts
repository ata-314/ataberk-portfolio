// The AI video prompt generator's fields. Shared with the prompt library:
// a prompt entry's `generator` object is a partial of this state, and the
// "Edit in the prompt generator" button opens the tool with it applied.
// Option ids are stable; their labels live in the tool.

export const CAMERA_MOVES = [
  "dolly-in", "dolly-out", "push-in", "pull-back", "orbit", "tracking", "drone-forward", "drone-ascending", "drone-descending",
  "crane", "fpv", "handheld", "whip-pan", "optical-zoom", "static", "parallax", "rack-focus", "vertigo",
] as const;
export type CameraMove = (typeof CAMERA_MOVES)[number];

export const LENSES = ["14mm", "24mm", "35mm", "50mm", "85mm", "135mm", "anamorphic", "macro"] as const;
export type Lens = (typeof LENSES)[number];

export const LIGHTING = ["golden-hour", "blue-hour", "daylight", "cinematic", "studio", "neon", "soft-shadows", "volumetric", "night"] as const;
export type Lighting = (typeof LIGHTING)[number];

export const FORMATS = ["9:16", "16:9", "1:1", "4:5", "21:9"] as const;
export type Format = (typeof FORMATS)[number];

export const TIMES = ["dawn", "morning", "noon", "afternoon", "sunset", "dusk", "night"] as const;
export const WEATHER = ["clear", "overcast", "fog", "rain", "snow", "storm", "wind"] as const;
export const MOODS = ["calm", "epic", "luxurious", "energetic", "mysterious", "warm", "melancholic", "futuristic", "playful", "dramatic"] as const;
export const STYLES = ["photoreal", "cinematic-film", "commercial", "documentary", "architectural-viz", "fashion-editorial", "3d-render", "anime", "stop-motion", "vintage-film"] as const;

export const OUTPUTS = ["detailed", "paragraph", "short", "multi", "json", "negative"] as const;
export type OutputKind = (typeof OUTPUTS)[number];

export type VideoPromptState = {
  model: string; // key in content/hub/video-models.ts, or "generic"
  language: "en" | "tr"; // language of the generated prompt
  subject: string;
  environment: string;
  action: string;
  background: string;
  timeOfDay: string; // one of TIMES or ""
  weather: string; // one of WEATHER or ""
  mood: string; // one of MOODS or ""
  style: string; // one of STYLES or ""
  camera: string[]; // CameraMove ids, in shot order
  lens: string; // Lens or ""
  lighting: string[]; // Lighting ids
  format: string; // Format
  duration: number; // seconds
  resolution: string; // "720p" | "1080p" | "4K" | ""
  fps: string; // "24" | "25" | "30" | "60" | ""
  motion: number; // 1 (subtle) … 5 (intense)
  cameraSpeed: string; // "slow" | "medium" | "fast"
  realism: number; // 1 (stylised) … 5 (photoreal)
  characterConsistency: boolean;
  architecturalConsistency: boolean;
  objectConsistency: boolean;
  negative: string; // things to avoid, free text
  sound: string; // sound design, free text
  reference: string; // what the reference image(s) show and how to use them
  startFrame: string; // description of the first frame
  endFrame: string; // description of the last frame
  multiScene: boolean;
  scenes: string[]; // one line per scene when multiScene is on
  output: string; // OutputKind
};

export const initialVideoPrompt: VideoPromptState = {
  model: "generic", language: "en", subject: "", environment: "", action: "", background: "", timeOfDay: "", weather: "", mood: "", style: "",
  camera: [], lens: "", lighting: [], format: "16:9", duration: 8, resolution: "", fps: "", motion: 3, cameraSpeed: "medium", realism: 4,
  characterConsistency: false, architecturalConsistency: false, objectConsistency: false, negative: "", sound: "", reference: "",
  startFrame: "", endFrame: "", multiScene: false, scenes: [], output: "detailed",
};
