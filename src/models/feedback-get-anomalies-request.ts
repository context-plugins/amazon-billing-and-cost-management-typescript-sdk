import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters anomaly results by the feedback field on the anomaly object. */
export const FeedbackGetAnomaliesRequest = {
  Yes: "YES",
  No: "NO",
  PlannedActivity: "PLANNED_ACTIVITY",
} as const;
export type FeedbackGetAnomaliesRequest =
  | (typeof FeedbackGetAnomaliesRequest)[keyof typeof FeedbackGetAnomaliesRequest]
  | (string & {});

export const feedbackGetAnomaliesRequestSchema: EnumSchema<FeedbackGetAnomaliesRequest> =
  s.enumOf<FeedbackGetAnomaliesRequest>(FeedbackGetAnomaliesRequest);
