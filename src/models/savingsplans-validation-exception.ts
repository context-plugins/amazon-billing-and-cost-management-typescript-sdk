import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsplansValidationException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsplansValidationExceptionSchema: Schema<SavingsplansValidationException> =
  s.object<SavingsplansValidationException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
