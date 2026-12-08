import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the created usage estimate. */
export const StatusAwsCostExplorerServiceWorkloadEstimateUsageApi = {
  Valid: "VALID",
  Invalid: "INVALID",
  Stale: "STALE",
} as const;
export type StatusAwsCostExplorerServiceWorkloadEstimateUsageApi =
  | (typeof StatusAwsCostExplorerServiceWorkloadEstimateUsageApi)[keyof typeof StatusAwsCostExplorerServiceWorkloadEstimateUsageApi]
  | (string & {});

export const statusAwsCostExplorerServiceWorkloadEstimateUsageApiSchema: EnumSchema<StatusAwsCostExplorerServiceWorkloadEstimateUsageApi> =
  s.enumOf<StatusAwsCostExplorerServiceWorkloadEstimateUsageApi>(
    StatusAwsCostExplorerServiceWorkloadEstimateUsageApi,
  );
