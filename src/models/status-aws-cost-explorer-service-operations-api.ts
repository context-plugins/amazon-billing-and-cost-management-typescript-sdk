import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of your TRN. This can be either Verified, Pending, Deleted, or Rejected. If the status
 * is Rejected, see statusReason for the reason.
 */
export const StatusAwsCostExplorerServiceOperationsApi = {
  Verified: "Verified",
  Pending: "Pending",
  Deleted: "Deleted",
  Rejected: "Rejected",
} as const;
export type StatusAwsCostExplorerServiceOperationsApi =
  | (typeof StatusAwsCostExplorerServiceOperationsApi)[keyof typeof StatusAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const statusAwsCostExplorerServiceOperationsApiSchema: EnumSchema<StatusAwsCostExplorerServiceOperationsApi> =
  s.enumOf<StatusAwsCostExplorerServiceOperationsApi>(StatusAwsCostExplorerServiceOperationsApi);
