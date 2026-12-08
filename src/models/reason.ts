import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
export const Reason = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  Other: "other",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
