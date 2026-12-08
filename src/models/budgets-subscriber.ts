import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionTypeSchema, type SubscriptionType } from "./subscription-type.js";

export type BudgetsSubscriber = {
  /** The type of notification that Amazon Web Services sends to a subscriber. */
  subscriptionType: SubscriptionType;
  /**
   * The address that Amazon Web Services sends budget notifications to, either an SNS topic or an
   * email. When you create a subscriber, the value of Address can't contain line breaks.
   */
  address: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsSubscriberSchema: Schema<BudgetsSubscriber> = s.object<BudgetsSubscriber>(
  {
    subscriptionType: subscriptionTypeSchema,
    address: s.string(),
    _keysMap: {
      subscriptionType: "SubscriptionType",
      address: "Address",
    },
  },
  { additionalProperties: s.json() },
);
