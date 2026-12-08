import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action. */
export const StatusAction = {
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
export type StatusAction = (typeof StatusAction)[keyof typeof StatusAction] | (string & {});

export const statusActionSchema: EnumSchema<StatusAction> = s.enumOf<StatusAction>(StatusAction);
