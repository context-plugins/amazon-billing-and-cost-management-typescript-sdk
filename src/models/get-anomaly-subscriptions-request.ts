import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAnomalySubscriptionsRequest = {
  /** A list of cost anomaly subscription ARNs. */
  subscriptionArnList?: string[];
  /** Cost anomaly monitor ARNs. */
  monitorArn?: string;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** The number of entries a paginated response contains. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnomalySubscriptionsRequestSchema: Schema<GetAnomalySubscriptionsRequest> =
  s.object<GetAnomalySubscriptionsRequest>(
    {
      subscriptionArnList: s.optional(s.array(s.string())),
      monitorArn: s.optional(s.string()),
      nextPageToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        subscriptionArnList: "SubscriptionArnList",
        monitorArn: "MonitorArn",
        nextPageToken: "NextPageToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
