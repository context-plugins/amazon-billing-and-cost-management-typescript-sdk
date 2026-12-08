import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsHealthStatusSchema,
  type BcmDashboardsHealthStatus,
} from "./bcm-dashboards-health-status.js";

export type ExecuteScheduledReportResponse = {
  healthStatus?: BcmDashboardsHealthStatus;
  /** Indicates whether the execution was successfully triggered. */
  executionTriggered?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeScheduledReportResponseSchema: Schema<ExecuteScheduledReportResponse> =
  s.object<ExecuteScheduledReportResponse>(
    {
      healthStatus: s.optional(s.lazy(() => bcmDashboardsHealthStatusSchema)),
      executionTriggered: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
