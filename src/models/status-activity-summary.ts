import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the activity. */
export const StatusActivitySummary = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Expiring: "EXPIRING",
} as const;
export type StatusActivitySummary =
  | (typeof StatusActivitySummary)[keyof typeof StatusActivitySummary]
  | (string & {});

export const statusActivitySummarySchema: EnumSchema<StatusActivitySummary> =
  s.enumOf<StatusActivitySummary>(StatusActivitySummary);
