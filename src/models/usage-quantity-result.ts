import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsageQuantityResult = {
  /** The numeric value of the usage quantity result. */
  amount?: number;
  /** The unit of measurement for the usage quantity result. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageQuantityResultSchema: Schema<UsageQuantityResult> = s.object<UsageQuantityResult>(
  {
    amount: s.optional(s.float64()),
    unit: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
