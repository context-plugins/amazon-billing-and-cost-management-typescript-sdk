import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status code. HEALTHY indicates the scheduled report is configured properly and has all
 * required permissions to execute. UNHEALTHY indicates the scheduled report is unable to deliver
 * the notification to the default Amazon EventBridge EventBus in your account and your action is
 * needed. The reason for the unhealthy state is captured in the health status reasons.
 */
export const StatusCodeAwsCostExplorerServiceScheduledReportApi = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusCodeAwsCostExplorerServiceScheduledReportApi =
  | (typeof StatusCodeAwsCostExplorerServiceScheduledReportApi)[keyof typeof StatusCodeAwsCostExplorerServiceScheduledReportApi]
  | (string & {});

export const statusCodeAwsCostExplorerServiceScheduledReportApiSchema: EnumSchema<StatusCodeAwsCostExplorerServiceScheduledReportApi> =
  s.enumOf<StatusCodeAwsCostExplorerServiceScheduledReportApi>(
    StatusCodeAwsCostExplorerServiceScheduledReportApi,
  );
