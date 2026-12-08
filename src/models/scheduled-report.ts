import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsHealthStatusSchema,
  type BcmDashboardsHealthStatus,
} from "./bcm-dashboards-health-status.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { scheduleConfigSchema, type ScheduleConfig } from "./schedule-config.js";

export type ScheduledReport = {
  /** The ARN of the scheduled report. */
  arn?: string;
  /** The name of the scheduled report. */
  name: string;
  /** The ARN of the dashboard associated with the scheduled report. */
  dashboardArn: string;
  /**
   * The ARN of the IAM role that the scheduled report uses to execute. Amazon Web Services Billing
   * and Cost Management Dashboards will assume this IAM role while executing the scheduled report.
   */
  scheduledReportExecutionRoleArn: string;
  scheduleConfig: ScheduleConfig;
  /** A description of the scheduled report's purpose or contents. */
  description?: string;
  /** The list of widget identifiers included in the scheduled report. */
  widgetIds?: string[];
  widgetDateRangeOverride?: DateTimeRange;
  /** The timestamp when the scheduled report was created. */
  createdAt?: Date;
  /** The timestamp when the scheduled report was last modified. */
  updatedAt?: Date;
  /** The timestamp of the most recent execution of the scheduled report. */
  lastExecutionAt?: Date;
  healthStatus?: BcmDashboardsHealthStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledReportSchema: Schema<ScheduledReport> = s.object<ScheduledReport>(
  {
    arn: s.optional(s.string()),
    name: s.string(),
    dashboardArn: s.string(),
    scheduledReportExecutionRoleArn: s.string(),
    scheduleConfig: scheduleConfigSchema,
    description: s.optional(s.string()),
    widgetIds: s.optional(s.array(s.string())),
    widgetDateRangeOverride: s.optional(s.lazy(() => dateTimeRangeSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    lastExecutionAt: s.optional(s.dateTime()),
    healthStatus: s.optional(s.lazy(() => bcmDashboardsHealthStatusSchema)),
  },
  { additionalProperties: s.json() },
);
