import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the cost allocation tag backfill request. */
export const BackfillStatus = {
  Succeeded: "SUCCEEDED",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type BackfillStatus = (typeof BackfillStatus)[keyof typeof BackfillStatus] | (string & {});

export const backfillStatusSchema: EnumSchema<BackfillStatus> = s.enumOf<BackfillStatus>(BackfillStatus);
