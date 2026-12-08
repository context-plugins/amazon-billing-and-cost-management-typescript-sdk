import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreetierValidationException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetierValidationExceptionSchema: Schema<FreetierValidationException> =
  s.object<FreetierValidationException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
