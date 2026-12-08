import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of action at the time of the event. */
export const StatusActionHistory = {
  Standby: "STANDBY",
  Pending: "PENDING",
  ExecutionInProgress: "EXECUTION_IN_PROGRESS",
  ExecutionSuccess: "EXECUTION_SUCCESS",
  ExecutionFailure: "EXECUTION_FAILURE",
  ReverseInProgress: "REVERSE_IN_PROGRESS",
  ReverseSuccess: "REVERSE_SUCCESS",
  ReverseFailure: "REVERSE_FAILURE",
  ResetInProgress: "RESET_IN_PROGRESS",
  ResetFailure: "RESET_FAILURE",
} as const;
export type StatusActionHistory =
  | (typeof StatusActionHistory)[keyof typeof StatusActionHistory]
  | (string & {});

export const statusActionHistorySchema: EnumSchema<StatusActionHistory> =
  s.enumOf<StatusActionHistory>(StatusActionHistory);
