import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySubscriptionSchema, type AnomalySubscription } from "./anomaly-subscription.js";

export type GetAnomalySubscriptionsResponse = {
  /** A list of cost anomaly subscriptions that includes the detailed metadata for each one. */
  anomalySubscriptions: AnomalySubscription[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnomalySubscriptionsResponseSchema: Schema<GetAnomalySubscriptionsResponse> =
  s.object<GetAnomalySubscriptionsResponse>(
    {
      anomalySubscriptions: s.array(s.lazy(() => anomalySubscriptionSchema)),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        anomalySubscriptions: "AnomalySubscriptions",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
