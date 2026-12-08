import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusReasonAwsCostExplorerServiceScheduledReportApi = {
  DataSourceAccessDenied: "DATA_SOURCE_ACCESS_DENIED",
  ExecutionRoleAssumeFailed: "EXECUTION_ROLE_ASSUME_FAILED",
  ExecutionRoleInsufficientPermissions: "EXECUTION_ROLE_INSUFFICIENT_PERMISSIONS",
  DashboardNotFound: "DASHBOARD_NOT_FOUND",
  DashboardAccessDenied: "DASHBOARD_ACCESS_DENIED",
  InternalFailure: "INTERNAL_FAILURE",
  WidgetIdNotFound: "WIDGET_ID_NOT_FOUND",
} as const;
export type StatusReasonAwsCostExplorerServiceScheduledReportApi =
  | (typeof StatusReasonAwsCostExplorerServiceScheduledReportApi)[keyof typeof StatusReasonAwsCostExplorerServiceScheduledReportApi]
  | (string & {});

export const statusReasonAwsCostExplorerServiceScheduledReportApiSchema: EnumSchema<StatusReasonAwsCostExplorerServiceScheduledReportApi> =
  s.enumOf<StatusReasonAwsCostExplorerServiceScheduledReportApi>(
    StatusReasonAwsCostExplorerServiceScheduledReportApi,
  );
