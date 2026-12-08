import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The feedback value. */
export const Feedback = {
  Yes: "YES",
  No: "NO",
  PlannedActivity: "PLANNED_ACTIVITY",
} as const;
export type Feedback = (typeof Feedback)[keyof typeof Feedback] | (string & {});

export const feedbackSchema: EnumSchema<Feedback> = s.enumOf<Feedback>(Feedback);
