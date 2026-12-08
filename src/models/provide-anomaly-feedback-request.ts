import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  feedbackAwsCostExplorerServiceOperationsApiSchema,
  type FeedbackAwsCostExplorerServiceOperationsApi,
} from "./feedback-aws-cost-explorer-service-operations-api.js";

export type ProvideAnomalyFeedbackRequest = {
  /** A cost anomaly ID. */
  anomalyId: string;
  /** Describes whether the cost anomaly was a planned activity or you considered it an anomaly. */
  feedback: FeedbackAwsCostExplorerServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provideAnomalyFeedbackRequestSchema: Schema<ProvideAnomalyFeedbackRequest> =
  s.object<ProvideAnomalyFeedbackRequest>(
    {
      anomalyId: s.string(),
      feedback: feedbackAwsCostExplorerServiceOperationsApiSchema,
      _keysMap: {
        anomalyId: "AnomalyId",
        feedback: "Feedback",
      },
    },
    { additionalProperties: s.json() },
  );
