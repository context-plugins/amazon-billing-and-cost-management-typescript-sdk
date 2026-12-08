import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteTaxRegistrationError = {
  /**
   * The unique account identifier for the account whose tax registration couldn't be deleted during
   * the BatchDeleteTaxRegistration operation.
   */
  accountId: string;
  /** The error message for an individual failure in the BatchDeleteTaxRegistration operation. */
  message: string;
  /** The error code for an individual failure in BatchDeleteTaxRegistration operation. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteTaxRegistrationErrorSchema: Schema<BatchDeleteTaxRegistrationError> =
  s.object<BatchDeleteTaxRegistrationError>(
    {
      accountId: s.string(),
      message: s.string(),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
