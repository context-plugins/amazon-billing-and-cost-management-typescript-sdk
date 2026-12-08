import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsResourceTagSchema,
  type BcmDashboardsResourceTag,
} from "./bcm-dashboards-resource-tag.js";
import { scheduledReportInputSchema, type ScheduledReportInput } from "./scheduled-report-input.js";

export type CreateScheduledReportRequest = {
  scheduledReport: ScheduledReportInput;
  /** The tags to apply to the scheduled report resource for organization and management. */
  resourceTags?: BcmDashboardsResourceTag[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduledReportRequestSchema: Schema<CreateScheduledReportRequest> =
  s.object<CreateScheduledReportRequest>(
    {
      scheduledReport: scheduledReportInputSchema,
      resourceTags: s.optional(s.array(s.lazy(() => bcmDashboardsResourceTagSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
