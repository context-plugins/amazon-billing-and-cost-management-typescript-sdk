import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the validation exception. */
export const ReasonFieldValidationFailed = {
  FieldValidationFailed: "FieldValidationFailed",
  Other: "Other",
} as const;
export type ReasonFieldValidationFailed =
  | (typeof ReasonFieldValidationFailed)[keyof typeof ReasonFieldValidationFailed]
  | (string & {});

export const reasonFieldValidationFailedSchema: EnumSchema<ReasonFieldValidationFailed> =
  s.enumOf<ReasonFieldValidationFailed>(ReasonFieldValidationFailed);
