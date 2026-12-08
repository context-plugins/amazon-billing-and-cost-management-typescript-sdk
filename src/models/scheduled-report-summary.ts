import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsHealthStatusSchema,
  type BcmDashboardsHealthStatus,
} from "./bcm-dashboards-health-status.js";
import {
  stateScheduledReportSummarySchema,
  type StateScheduledReportSummary,
} from "./state-scheduled-report-summary.js";

export type ScheduledReportSummary = {
  /** The ARN of the scheduled report. */
  arn: string;
  /** The name of the scheduled report. */
  name: string;
  /** The ARN of the dashboard associated with the scheduled report. */
  dashboardArn: string;
  /** The schedule expression that defines when the report runs. */
  scheduleExpression: string;
  /** The state of the schedule: ENABLED or DISABLED. */
  state: StateScheduledReportSummary;
  healthStatus: BcmDashboardsHealthStatus;
  /** The time zone for the schedule expression, for example, UTC. */
  scheduleExpressionTimeZone?: string;
  /** The list of widget identifiers included in the scheduled report. */
  widgetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledReportSummarySchema: Schema<ScheduledReportSummary> = s.object<ScheduledReportSummary>(
  {
    arn: s.string(),
    name: s.string(),
    dashboardArn: s.string(),
    scheduleExpression: s.string(),
    state: stateScheduledReportSummarySchema,
    healthStatus: bcmDashboardsHealthStatusSchema,
    scheduleExpressionTimeZone: s.optional(s.string()),
    widgetIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
