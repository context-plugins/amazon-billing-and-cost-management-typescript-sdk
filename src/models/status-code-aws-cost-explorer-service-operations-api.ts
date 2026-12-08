import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code for the status of the execution. */
export const StatusCodeAwsCostExplorerServiceOperationsApi = {
  InitiationInProcess: "INITIATION_IN_PROCESS",
  QueryQueued: "QUERY_QUEUED",
  QueryInProcess: "QUERY_IN_PROCESS",
  QueryFailure: "QUERY_FAILURE",
  DeliveryInProcess: "DELIVERY_IN_PROCESS",
  DeliverySuccess: "DELIVERY_SUCCESS",
  DeliveryFailure: "DELIVERY_FAILURE",
} as const;
export type StatusCodeAwsCostExplorerServiceOperationsApi =
  | (typeof StatusCodeAwsCostExplorerServiceOperationsApi)[keyof typeof StatusCodeAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const statusCodeAwsCostExplorerServiceOperationsApiSchema: EnumSchema<StatusCodeAwsCostExplorerServiceOperationsApi> =
  s.enumOf<StatusCodeAwsCostExplorerServiceOperationsApi>(StatusCodeAwsCostExplorerServiceOperationsApi);
