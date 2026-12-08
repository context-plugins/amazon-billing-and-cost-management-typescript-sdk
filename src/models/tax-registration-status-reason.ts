import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxRegistrationStatusReason = {
  /**
   * A code that identifies the rejection reason (for example, NIT_MISMATCH or ENCRYPTED_PDF). If
   * the reason isn't recognized, the value is OTHER. New codes might be added in the future.
   */
  code?: string;
  /** A description of the rejection reason in English. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationStatusReasonSchema: Schema<TaxRegistrationStatusReason> =
  s.object<TaxRegistrationStatusReason>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
