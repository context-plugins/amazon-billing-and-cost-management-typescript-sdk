import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationExceptionDetail = {
  /** The field name where the invalid entry was detected. */
  fieldName: string;
  /** A message with the reason for the validation exception error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionDetailSchema: Schema<ValidationExceptionDetail> =
  s.object<ValidationExceptionDetail>(
    {
      fieldName: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
