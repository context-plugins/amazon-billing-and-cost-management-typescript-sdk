import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schedulePeriodSchema, type SchedulePeriod } from "./schedule-period.js";
import {
  stateAwsCostExplorerServiceScheduledReportApiSchema,
  type StateAwsCostExplorerServiceScheduledReportApi,
} from "./state-aws-cost-explorer-service-scheduled-report-api.js";

export type ScheduleConfig = {
  /**
   * The schedule expression that specifies when to trigger the scheduled report run. This value
   * must be a cron expression consisting of six fields separated by white spaces: cron(minutes
   * hours day_of_month month day_of_week year).
   */
  scheduleExpression?: string;
  /** The time zone for the schedule expression, for example, UTC. */
  scheduleExpressionTimeZone?: string;
  schedulePeriod?: SchedulePeriod;
  /**
   * The state of the schedule. ENABLED means the scheduled report runs according to its schedule
   * expression. DISABLED means the scheduled report is paused and will not run until re-enabled.
   */
  state?: StateAwsCostExplorerServiceScheduledReportApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleConfigSchema: Schema<ScheduleConfig> = s.object<ScheduleConfig>(
  {
    scheduleExpression: s.optional(s.string()),
    scheduleExpressionTimeZone: s.optional(s.string()),
    schedulePeriod: s.optional(s.lazy(() => schedulePeriodSchema)),
    state: s.optional(s.lazy(() => stateAwsCostExplorerServiceScheduledReportApiSchema)),
  },
  { additionalProperties: s.json() },
);
