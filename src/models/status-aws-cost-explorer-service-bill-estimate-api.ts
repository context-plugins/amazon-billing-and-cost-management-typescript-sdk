import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the bill estimate. */
export const StatusAwsCostExplorerServiceBillEstimateApi = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusAwsCostExplorerServiceBillEstimateApi =
  | (typeof StatusAwsCostExplorerServiceBillEstimateApi)[keyof typeof StatusAwsCostExplorerServiceBillEstimateApi]
  | (string & {});

export const statusAwsCostExplorerServiceBillEstimateApiSchema: EnumSchema<StatusAwsCostExplorerServiceBillEstimateApi> =
  s.enumOf<StatusAwsCostExplorerServiceBillEstimateApi>(StatusAwsCostExplorerServiceBillEstimateApi);
