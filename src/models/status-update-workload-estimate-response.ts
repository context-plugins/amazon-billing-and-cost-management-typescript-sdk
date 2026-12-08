import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated workload estimate. */
export const StatusUpdateWorkloadEstimateResponse = {
  Updating: "UPDATING",
  Valid: "VALID",
  Invalid: "INVALID",
  ActionNeeded: "ACTION_NEEDED",
} as const;
export type StatusUpdateWorkloadEstimateResponse =
  | (typeof StatusUpdateWorkloadEstimateResponse)[keyof typeof StatusUpdateWorkloadEstimateResponse]
  | (string & {});

export const statusUpdateWorkloadEstimateResponseSchema: EnumSchema<StatusUpdateWorkloadEstimateResponse> =
  s.enumOf<StatusUpdateWorkloadEstimateResponse>(StatusUpdateWorkloadEstimateResponse);
