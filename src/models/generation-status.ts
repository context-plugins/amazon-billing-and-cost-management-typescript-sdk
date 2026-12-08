import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the recommendation generation succeeded, is processing, or failed. */
export const GenerationStatus = {
  Succeeded: "SUCCEEDED",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type GenerationStatus = (typeof GenerationStatus)[keyof typeof GenerationStatus] | (string & {});

export const generationStatusSchema: EnumSchema<GenerationStatus> =
  s.enumOf<GenerationStatus>(GenerationStatus);
