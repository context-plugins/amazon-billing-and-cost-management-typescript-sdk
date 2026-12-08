import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the failed status. */
export const StatusReasonAwsCostExplorerServiceOperationsApi = {
  InsufficientPermission: "INSUFFICIENT_PERMISSION",
  BillOwnerChanged: "BILL_OWNER_CHANGED",
  InternalFailure: "INTERNAL_FAILURE",
  Deprecated: "DEPRECATED",
} as const;
export type StatusReasonAwsCostExplorerServiceOperationsApi =
  | (typeof StatusReasonAwsCostExplorerServiceOperationsApi)[keyof typeof StatusReasonAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const statusReasonAwsCostExplorerServiceOperationsApiSchema: EnumSchema<StatusReasonAwsCostExplorerServiceOperationsApi> =
  s.enumOf<StatusReasonAwsCostExplorerServiceOperationsApi>(StatusReasonAwsCostExplorerServiceOperationsApi);
