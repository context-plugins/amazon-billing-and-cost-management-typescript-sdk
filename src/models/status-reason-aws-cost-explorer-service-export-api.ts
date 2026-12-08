import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The description for the status code. */
export const StatusReasonAwsCostExplorerServiceExportApi = {
  InsufficientPermission: "INSUFFICIENT_PERMISSION",
  BillOwnerChanged: "BILL_OWNER_CHANGED",
  InternalFailure: "INTERNAL_FAILURE",
  Deprecated: "DEPRECATED",
} as const;
export type StatusReasonAwsCostExplorerServiceExportApi =
  | (typeof StatusReasonAwsCostExplorerServiceExportApi)[keyof typeof StatusReasonAwsCostExplorerServiceExportApi]
  | (string & {});

export const statusReasonAwsCostExplorerServiceExportApiSchema: EnumSchema<StatusReasonAwsCostExplorerServiceExportApi> =
  s.enumOf<StatusReasonAwsCostExplorerServiceExportApi>(StatusReasonAwsCostExplorerServiceExportApi);
