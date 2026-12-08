import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BusinessSupportServiceSpend = {
  /** The name of the Amazon Web Services service contributing to the Support-eligible spend. */
  contributingService: string;
  /** The type of the line item. Valid values: Usage. */
  itemType: string;
  /** A human-readable description of the service spend entry. */
  description?: string;
  /** The Support-eligible spend amount for this service. */
  chargeAmount: string;
  /** The ISO 4217 currency code for the charge amount (for example, USD). */
  currency: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessSupportServiceSpendSchema: Schema<BusinessSupportServiceSpend> =
  s.object<BusinessSupportServiceSpend>(
    {
      contributingService: s.string(),
      itemType: s.string(),
      description: s.optional(s.string()),
      chargeAmount: s.string(),
      currency: s.string(),
    },
    { additionalProperties: s.json() },
  );
