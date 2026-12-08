import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes whether the cost anomaly was a planned activity or you considered it an anomaly. */
export const FeedbackAwsCostExplorerServiceOperationsApi = {
  Yes: "YES",
  No: "NO",
  PlannedActivity: "PLANNED_ACTIVITY",
} as const;
export type FeedbackAwsCostExplorerServiceOperationsApi =
  | (typeof FeedbackAwsCostExplorerServiceOperationsApi)[keyof typeof FeedbackAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const feedbackAwsCostExplorerServiceOperationsApiSchema: EnumSchema<FeedbackAwsCostExplorerServiceOperationsApi> =
  s.enumOf<FeedbackAwsCostExplorerServiceOperationsApi>(FeedbackAwsCostExplorerServiceOperationsApi);
