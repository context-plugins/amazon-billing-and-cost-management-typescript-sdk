import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { scheduleConfigSchema, type ScheduleConfig } from "./schedule-config.js";

export type ScheduledReportInput = {
  /** The name of the scheduled report. */
  name: string;
  /** The ARN of the dashboard to generate the scheduled report from. */
  dashboardArn: string;
  /**
   * The ARN of the IAM role that the scheduled report uses to execute. Amazon Web Services Billing
   * and Cost Management Dashboards will assume this IAM role while executing the scheduled report.
   */
  scheduledReportExecutionRoleArn: string;
  scheduleConfig: ScheduleConfig;
  /** A description of the scheduled report's purpose or contents. */
  description?: string;
  /**
   * The list of widget identifiers to include in the scheduled report. If not specified, all
   * widgets in the dashboard are included.
   */
  widgetIds?: string[];
  widgetDateRangeOverride?: DateTimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledReportInputSchema: Schema<ScheduledReportInput> = s.object<ScheduledReportInput>(
  {
    name: s.string(),
    dashboardArn: s.string(),
    scheduledReportExecutionRoleArn: s.string(),
    scheduleConfig: scheduleConfigSchema,
    description: s.optional(s.string()),
    widgetIds: s.optional(s.array(s.string())),
    widgetDateRangeOverride: s.optional(s.lazy(() => dateTimeRangeSchema)),
  },
  { additionalProperties: s.json() },
);
