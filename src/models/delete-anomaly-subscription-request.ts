import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAnomalySubscriptionRequest = {
  /** The unique identifier of the cost anomaly subscription that you want to delete. */
  subscriptionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAnomalySubscriptionRequestSchema: Schema<DeleteAnomalySubscriptionRequest> =
  s.object<DeleteAnomalySubscriptionRequest>(
    {
      subscriptionArn: s.string(),
      _keysMap: {
        subscriptionArn: "SubscriptionArn",
      },
    },
    { additionalProperties: s.json() },
  );
