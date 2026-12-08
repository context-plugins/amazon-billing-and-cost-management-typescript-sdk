import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchPutTaxRegistrationError = {
  /**
   * The unique account identifier for the account that the tax registration couldn't be added, or
   * updated during the BatchPutTaxRegistration operation.
   */
  accountId: string;
  /** The error message for an individual failure in the BatchPutTaxRegistration operation. */
  message: string;
  /** The error code for an individual failure in the BatchPutTaxRegistration operation. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutTaxRegistrationErrorSchema: Schema<BatchPutTaxRegistrationError> =
  s.object<BatchPutTaxRegistrationError>(
    {
      accountId: s.string(),
      message: s.string(),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
