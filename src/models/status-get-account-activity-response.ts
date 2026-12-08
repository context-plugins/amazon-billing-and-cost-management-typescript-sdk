import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current activity status. */
export const StatusGetAccountActivityResponse = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Expiring: "EXPIRING",
} as const;
export type StatusGetAccountActivityResponse =
  | (typeof StatusGetAccountActivityResponse)[keyof typeof StatusGetAccountActivityResponse]
  | (string & {});

export const statusGetAccountActivityResponseSchema: EnumSchema<StatusGetAccountActivityResponse> =
  s.enumOf<StatusGetAccountActivityResponse>(StatusGetAccountActivityResponse);
