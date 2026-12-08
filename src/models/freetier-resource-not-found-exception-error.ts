import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreetierResourceNotFoundExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetierResourceNotFoundExceptionErrorSchema: Schema<FreetierResourceNotFoundExceptionError> =
  s.object<FreetierResourceNotFoundExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
