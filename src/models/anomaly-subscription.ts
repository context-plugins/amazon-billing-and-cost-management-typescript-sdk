import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import { frequencySchema, type Frequency } from "./frequency.js";
import { subscriberSchema, type Subscriber } from "./subscriber.js";

export type AnomalySubscription = {
  /** The AnomalySubscription Amazon Resource Name (ARN). */
  subscriptionArn?: string;
  /** Your unique account identifier. */
  accountId?: string;
  /** A list of cost anomaly monitors. */
  monitorArnList: string[];
  /** A list of subscribers to notify. */
  subscribers: Subscriber[];
  /**
   * (deprecated) An absolute dollar value that must be exceeded by the anomaly's total impact (see
   * Impact for more details) for an anomaly notification to be generated. This field has been
   * deprecated. To specify a threshold, use ThresholdExpression. Continued use of Threshold will be
   * treated as shorthand syntax for a ThresholdExpression. One of Threshold or ThresholdExpression
   * is required for this resource. You cannot specify both.
   */
  threshold?: number;
  /**
   * The frequency that anomaly notifications are sent. Notifications are sent either over email
   * (for DAILY and WEEKLY frequencies) or SNS (for IMMEDIATE frequency). For more information, see
   * Creating an Amazon SNS topic for anomaly notifications.
   */
  frequency: Frequency;
  /** The name for the subscription. */
  subscriptionName: string;
  thresholdExpression?: Expression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalySubscriptionSchema: Schema<AnomalySubscription> = s.object<AnomalySubscription>(
  {
    subscriptionArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    monitorArnList: s.array(s.string()),
    subscribers: s.array(s.lazy(() => subscriberSchema)),
    threshold: s.optional(s.float64()),
    frequency: frequencySchema,
    subscriptionName: s.string(),
    thresholdExpression: s.optional(s.lazy(() => expressionSchema)),
    _keysMap: {
      subscriptionArn: "SubscriptionArn",
      accountId: "AccountId",
      monitorArnList: "MonitorArnList",
      subscribers: "Subscribers",
      threshold: "Threshold",
      frequency: "Frequency",
      subscriptionName: "SubscriptionName",
      thresholdExpression: "ThresholdExpression",
    },
  },
  { additionalProperties: s.json() },
);
