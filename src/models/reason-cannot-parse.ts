import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides a single, overarching explanation for the validation failure. */
export const ReasonCannotParse = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  Other: "other",
} as const;
export type ReasonCannotParse = (typeof ReasonCannotParse)[keyof typeof ReasonCannotParse] | (string & {});

export const reasonCannotParseSchema: EnumSchema<ReasonCannotParse> =
  s.enumOf<ReasonCannotParse>(ReasonCannotParse);
