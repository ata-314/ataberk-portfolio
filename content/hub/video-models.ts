import type { L, Source } from "@/content/hub/types";

// What each AI video model actually supports, read from its maker's own
// documentation. The prompt generator, the model comparison tool and the cost
// calculator read this file; nothing about a model is shown that is not here.
//
// `null` means the maker's pages do not state it: the interface then says
// "not stated" instead of guessing. Re-read the sources and bump `checked`
// whenever a model version changes.

export type Support = boolean | null;

export type VideoModel = {
  key: string;
  name: string; // product name as the maker writes it
  version: string; // the version these facts describe
  maker: string;
  url: string; // official product page
  access: L<string>; // where it can be used (app, API, partner platforms)
  durations: number[]; // clip lengths in seconds offered per generation ([] = not stated)
  aspectRatios: string[]; // [] = not stated
  resolutions: string[]; // e.g. "720p", "1080p" ([] = not stated)
  fps: number[]; // [] = not stated
  textToVideo: Support;
  imageToVideo: Support; // a start frame
  endFrame: Support; // first and last frame control
  referenceImages: Support; // character/object/style references beyond a start frame
  nativeAudio: Support; // generates sound with the picture
  negativePrompt: Support; // a separate negative prompt field
  multiShot: Support; // several shots from one prompt
  cameraControl: "prompt" | "native" | null; // moves described in text, or a dedicated control
  promptGuide: L<string>; // the maker's own advice on how to write prompts, summarised
  notes: L<string[]>; // limits worth knowing, each from the sources
  sources: Source[];
  checked: string; // ISO date the sources were read
};

export const videoModels: VideoModel[] = [];

export const videoModel = (key: string) => videoModels.find((m) => m.key === key);
