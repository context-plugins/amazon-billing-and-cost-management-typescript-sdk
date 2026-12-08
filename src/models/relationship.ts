import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of relationship between the custom line item and the associated resource. */
export const Relationship = {
  Parent: "PARENT",
  Child: "CHILD",
} as const;
export type Relationship = (typeof Relationship)[keyof typeof Relationship] | (string & {});

export const relationshipSchema: EnumSchema<Relationship> = s.enumOf<Relationship>(Relationship);
