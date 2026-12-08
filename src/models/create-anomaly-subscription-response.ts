import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAnomalySubscriptionResponse = {
  /** The unique identifier of your newly created cost anomaly subscription. */
  subscriptionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnomalySubscriptionResponseSchema: Schema<CreateAnomalySubscriptionResponse> =
  s.object<CreateAnomalySubscriptionResponse>(
    {
      subscriptionArn: s.string(),
      _keysMap: {
        subscriptionArn: "SubscriptionArn",
      },
    },
    { additionalProperties: s.json() },
  );
