import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of notification that Amazon Web Services sends to a subscriber. */
export const SubscriptionType = {
  Sns: "SNS",
  Email: "EMAIL",
} as const;
export type SubscriptionType = (typeof SubscriptionType)[keyof typeof SubscriptionType] | (string & {});

export const subscriptionTypeSchema: EnumSchema<SubscriptionType> =
  s.enumOf<SubscriptionType>(SubscriptionType);
