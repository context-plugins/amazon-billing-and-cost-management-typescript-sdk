import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhilippinesAdditionalInfo = {
  /**
   * Indicates whether the account is VAT-registered with the Philippines Bureau of Internal Revenue
   * (BIR).
   */
  isVatRegistered?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const philippinesAdditionalInfoSchema: Schema<PhilippinesAdditionalInfo> =
  s.object<PhilippinesAdditionalInfo>(
    {
      isVatRegistered: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
