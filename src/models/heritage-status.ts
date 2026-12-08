import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tax inheritance status. */
export const HeritageStatus = {
  OptIn: "OptIn",
  OptOut: "OptOut",
} as const;
export type HeritageStatus = (typeof HeritageStatus)[keyof typeof HeritageStatus] | (string & {});

export const heritageStatusSchema: EnumSchema<HeritageStatus> = s.enumOf<HeritageStatus>(HeritageStatus);
