import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { scheduleConfigSchema, type ScheduleConfig } from "./schedule-config.js";

export type UpdateScheduledReportRequest = {
  /** The ARN of the scheduled report to update. */
  arn: string;
  /** The new name for the scheduled report. */
  name?: string;
  /** The new description for the scheduled report. */
  description?: string;
  /** The ARN of the dashboard to associate with the scheduled report. */
  dashboardArn?: string;
  /**
   * The ARN of the IAM role that the scheduled report uses to execute. Amazon Web Services Billing
   * and Cost Management Dashboards will assume this IAM role while executing the scheduled report.
   */
  scheduledReportExecutionRoleArn?: string;
  scheduleConfig?: ScheduleConfig;
  /**
   * The list of widget identifiers to include in the scheduled report. If not specified, all
   * widgets in the dashboard are included.
   */
  widgetIds?: string[];
  widgetDateRangeOverride?: DateTimeRange;
  /** Set to true to clear existing widgetIds. */
  clearWidgetIds?: boolean;
  /** Set to true to clear existing widgetDateRangeOverride. */
  clearWidgetDateRangeOverride?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledReportRequestSchema: Schema<UpdateScheduledReportRequest> =
  s.object<UpdateScheduledReportRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      dashboardArn: s.optional(s.string()),
      scheduledReportExecutionRoleArn: s.optional(s.string()),
      scheduleConfig: s.optional(s.lazy(() => scheduleConfigSchema)),
      widgetIds: s.optional(s.array(s.string())),
      widgetDateRangeOverride: s.optional(s.lazy(() => dateTimeRangeSchema)),
      clearWidgetIds: s.optional(s.boolean()),
      clearWidgetDateRangeOverride: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
