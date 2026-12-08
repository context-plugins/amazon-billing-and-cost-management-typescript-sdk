import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxInheritanceDetails = {
  /** Tax inheritance parent account information associated with the account. */
  parentEntityId?: string;
  /** Tax inheritance reason information associated with the account. */
  inheritanceObtainedReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxInheritanceDetailsSchema: Schema<TaxInheritanceDetails> = s.object<TaxInheritanceDetails>(
  {
    parentEntityId: s.optional(s.string()),
    inheritanceObtainedReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
