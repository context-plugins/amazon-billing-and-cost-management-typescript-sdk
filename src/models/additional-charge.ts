import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdditionalCharge = {
  /** A description of the additional charge. */
  description: string;
  /** The charge amount. */
  amount?: string;
  /** The type of additional charge. */
  chargeType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalChargeSchema: Schema<AdditionalCharge> = s.object<AdditionalCharge>(
  {
    description: s.string(),
    amount: s.optional(s.string()),
    chargeType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
