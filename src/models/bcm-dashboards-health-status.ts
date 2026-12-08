import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeAwsCostExplorerServiceScheduledReportApiSchema,
  type StatusCodeAwsCostExplorerServiceScheduledReportApi,
} from "./status-code-aws-cost-explorer-service-scheduled-report-api.js";
import {
  statusReasonAwsCostExplorerServiceScheduledReportApiSchema,
  type StatusReasonAwsCostExplorerServiceScheduledReportApi,
} from "./status-reason-aws-cost-explorer-service-scheduled-report-api.js";

export type BcmDashboardsHealthStatus = {
  /**
   * The health status code. HEALTHY indicates the scheduled report is configured properly and has
   * all required permissions to execute. UNHEALTHY indicates the scheduled report is unable to
   * deliver the notification to the default Amazon EventBridge EventBus in your account and your
   * action is needed. The reason for the unhealthy state is captured in the health status reasons.
   */
  statusCode: StatusCodeAwsCostExplorerServiceScheduledReportApi;
  /** The timestamp when the health status was last refreshed. */
  lastRefreshedAt?: Date;
  /**
   * The list of reasons for the current health status. Only present when the status is UNHEALTHY.
   */
  statusReasons?: StatusReasonAwsCostExplorerServiceScheduledReportApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsHealthStatusSchema: Schema<BcmDashboardsHealthStatus> =
  s.object<BcmDashboardsHealthStatus>(
    {
      statusCode: statusCodeAwsCostExplorerServiceScheduledReportApiSchema,
      lastRefreshedAt: s.optional(s.dateTime()),
      statusReasons: s.optional(
        s.array(s.lazy(() => statusReasonAwsCostExplorerServiceScheduledReportApiSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
