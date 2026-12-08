import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreetierValidationExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetierValidationExceptionErrorSchema: Schema<FreetierValidationExceptionError> =
  s.object<FreetierValidationExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
