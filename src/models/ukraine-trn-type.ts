import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tax registration type. */
export const UkraineTrnType = {
  Business: "Business",
  Individual: "Individual",
} as const;
export type UkraineTrnType = (typeof UkraineTrnType)[keyof typeof UkraineTrnType] | (string & {});

export const ukraineTrnTypeSchema: EnumSchema<UkraineTrnType> = s.enumOf<UkraineTrnType>(UkraineTrnType);
