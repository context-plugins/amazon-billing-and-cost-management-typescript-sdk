import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxValidationExceptionField = {
  /** The name of the parameter that caused a ValidationException error. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxValidationExceptionFieldSchema: Schema<TaxValidationExceptionField> =
  s.object<TaxValidationExceptionField>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
