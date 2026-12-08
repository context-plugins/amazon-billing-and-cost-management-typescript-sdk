import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
export const ReasonOther = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  Other: "other",
} as const;
export type ReasonOther = (typeof ReasonOther)[keyof typeof ReasonOther] | (string & {});

export const reasonOtherSchema: EnumSchema<ReasonOther> = s.enumOf<ReasonOther>(ReasonOther);
