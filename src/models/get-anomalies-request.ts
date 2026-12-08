import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyDateIntervalSchema, type AnomalyDateInterval } from "./anomaly-date-interval.js";
import {
  feedbackGetAnomaliesRequestSchema,
  type FeedbackGetAnomaliesRequest,
} from "./feedback-get-anomalies-request.js";
import { totalImpactFilterSchema, type TotalImpactFilter } from "./total-impact-filter.js";

export type GetAnomaliesRequest = {
  /**
   * Retrieves all of the cost anomalies detected for a specific cost anomaly monitor Amazon
   * Resource Name (ARN).
   */
  monitorArn?: string;
  dateInterval: AnomalyDateInterval;
  /** Filters anomaly results by the feedback field on the anomaly object. */
  feedback?: FeedbackGetAnomaliesRequest;
  totalImpact?: TotalImpactFilter;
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

export const getAnomaliesRequestSchema: Schema<GetAnomaliesRequest> = s.object<GetAnomaliesRequest>(
  {
    monitorArn: s.optional(s.string()),
    dateInterval: anomalyDateIntervalSchema,
    feedback: s.optional(s.lazy(() => feedbackGetAnomaliesRequestSchema)),
    totalImpact: s.optional(s.lazy(() => totalImpactFilterSchema)),
    nextPageToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      monitorArn: "MonitorArn",
      dateInterval: "DateInterval",
      feedback: "Feedback",
      totalImpact: "TotalImpact",
      nextPageToken: "NextPageToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
