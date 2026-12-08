import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledReportSummarySchema, type ScheduledReportSummary } from "./scheduled-report-summary.js";

export type ListScheduledReportsResponse = {
  /**
   * An array of scheduled report summaries, containing basic information about each scheduled
   * report.
   */
  scheduledReports: ScheduledReportSummary[];
  /**
   * The token to use to retrieve the next page of results. Not returned if there are no more
   * results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledReportsResponseSchema: Schema<ListScheduledReportsResponse> =
  s.object<ListScheduledReportsResponse>(
    {
      scheduledReports: s.array(s.lazy(() => scheduledReportSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
