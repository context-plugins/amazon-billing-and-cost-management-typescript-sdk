import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAnomalySubscriptionResponse = {
  /** A cost anomaly subscription ARN. */
  subscriptionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnomalySubscriptionResponseSchema: Schema<UpdateAnomalySubscriptionResponse> =
  s.object<UpdateAnomalySubscriptionResponse>(
    {
      subscriptionArn: s.string(),
      _keysMap: {
        subscriptionArn: "SubscriptionArn",
      },
    },
    { additionalProperties: s.json() },
  );
