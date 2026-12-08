import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsageQuantity = {
  /** The start hour of the usage period. */
  startHour?: string;
  /** The unit of measurement for the usage quantity. */
  unit?: string;
  /** The numeric value of the usage quantity. */
  amount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageQuantitySchema: Schema<UsageQuantity> = s.object<UsageQuantity>(
  {
    startHour: s.optional(s.string()),
    unit: s.optional(s.string()),
    amount: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
