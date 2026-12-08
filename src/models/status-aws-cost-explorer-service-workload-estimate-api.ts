import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the workload estimate. */
export const StatusAwsCostExplorerServiceWorkloadEstimateApi = {
  Updating: "UPDATING",
  Valid: "VALID",
  Invalid: "INVALID",
  ActionNeeded: "ACTION_NEEDED",
} as const;
export type StatusAwsCostExplorerServiceWorkloadEstimateApi =
  | (typeof StatusAwsCostExplorerServiceWorkloadEstimateApi)[keyof typeof StatusAwsCostExplorerServiceWorkloadEstimateApi]
  | (string & {});

export const statusAwsCostExplorerServiceWorkloadEstimateApiSchema: EnumSchema<StatusAwsCostExplorerServiceWorkloadEstimateApi> =
  s.enumOf<StatusAwsCostExplorerServiceWorkloadEstimateApi>(StatusAwsCostExplorerServiceWorkloadEstimateApi);
