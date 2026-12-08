import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  frequencyUpdateAnomalySubscriptionRequestSchema,
  type FrequencyUpdateAnomalySubscriptionRequest,
} from "./frequency-update-anomaly-subscription-request.js";
import { subscriberSchema, type Subscriber } from "./subscriber.js";

export type UpdateAnomalySubscriptionRequest = {
  /** A cost anomaly subscription Amazon Resource Name (ARN). */
  subscriptionArn: string;
  /**
   * (deprecated) The update to the threshold value for receiving notifications. This field has been
   * deprecated. To update a threshold, use ThresholdExpression. Continued use of Threshold will be
   * treated as shorthand syntax for a ThresholdExpression. You can specify either Threshold or
   * ThresholdExpression, but not both.
   */
  threshold?: number;
  /** The update to the frequency value that subscribers receive notifications. */
  frequency?: FrequencyUpdateAnomalySubscriptionRequest;
  /** A list of cost anomaly monitor ARNs. */
  monitorArnList?: string[];
  /** The update to the subscriber list. */
  subscribers?: Subscriber[];
  /** The new name of the subscription. */
  subscriptionName?: string;
  thresholdExpression?: Expression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnomalySubscriptionRequestSchema: Schema<UpdateAnomalySubscriptionRequest> =
  s.object<UpdateAnomalySubscriptionRequest>(
    {
      subscriptionArn: s.string(),
      threshold: s.optional(s.float64()),
      frequency: s.optional(s.lazy(() => frequencyUpdateAnomalySubscriptionRequestSchema)),
      monitorArnList: s.optional(s.array(s.string())),
      subscribers: s.optional(s.array(s.lazy(() => subscriberSchema))),
      subscriptionName: s.optional(s.string()),
      thresholdExpression: s.optional(s.lazy(() => expressionSchema)),
      _keysMap: {
        subscriptionArn: "SubscriptionArn",
        threshold: "Threshold",
        frequency: "Frequency",
        monitorArnList: "MonitorArnList",
        subscribers: "Subscribers",
        subscriptionName: "SubscriptionName",
        thresholdExpression: "ThresholdExpression",
      },
    },
    { additionalProperties: s.json() },
  );
