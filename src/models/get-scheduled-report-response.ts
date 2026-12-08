import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledReportSchema, type ScheduledReport } from "./scheduled-report.js";

export type GetScheduledReportResponse = {
  scheduledReport: ScheduledReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledReportResponseSchema: Schema<GetScheduledReportResponse> =
  s.object<GetScheduledReportResponse>(
    {
      scheduledReport: scheduledReportSchema,
    },
    { additionalProperties: s.json() },
  );
