import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monetaryAmountSchema, type MonetaryAmount } from "./monetary-amount.js";

/** Exactly one member is set. */
export type ActivityReward = {
  credit?: MonetaryAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activityRewardSchema: Schema<ActivityReward> = s.object<ActivityReward>(
  {
    credit: s.optional(s.lazy(() => monetaryAmountSchema)),
  },
  { additionalProperties: s.json() },
);
