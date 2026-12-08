import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsplansServiceQuotaExceededExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsplansServiceQuotaExceededExceptionErrorSchema: Schema<SavingsplansServiceQuotaExceededExceptionError> =
  s.object<SavingsplansServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
