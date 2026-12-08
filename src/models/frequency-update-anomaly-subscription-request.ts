import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The update to the frequency value that subscribers receive notifications. */
export const FrequencyUpdateAnomalySubscriptionRequest = {
  Daily: "DAILY",
  Immediate: "IMMEDIATE",
  Weekly: "WEEKLY",
} as const;
export type FrequencyUpdateAnomalySubscriptionRequest =
  | (typeof FrequencyUpdateAnomalySubscriptionRequest)[keyof typeof FrequencyUpdateAnomalySubscriptionRequest]
  | (string & {});

export const frequencyUpdateAnomalySubscriptionRequestSchema: EnumSchema<FrequencyUpdateAnomalySubscriptionRequest> =
  s.enumOf<FrequencyUpdateAnomalySubscriptionRequest>(FrequencyUpdateAnomalySubscriptionRequest);
