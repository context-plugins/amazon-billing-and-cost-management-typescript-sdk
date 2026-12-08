import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the schedule: ENABLED or DISABLED. */
export const StateScheduledReportSummary = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateScheduledReportSummary =
  | (typeof StateScheduledReportSummary)[keyof typeof StateScheduledReportSummary]
  | (string & {});

export const stateScheduledReportSummarySchema: EnumSchema<StateScheduledReportSummary> =
  s.enumOf<StateScheduledReportSummary>(StateScheduledReportSummary);
