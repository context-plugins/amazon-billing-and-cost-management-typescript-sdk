import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsageAmount = {
  /** The start hour of the usage period. */
  startHour: string;
  /** The usage amount for the period. */
  amount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageAmountSchema: Schema<UsageAmount> = s.object<UsageAmount>(
  {
    startHour: s.string(),
    amount: s.float64(),
  },
  { additionalProperties: s.json() },
);
