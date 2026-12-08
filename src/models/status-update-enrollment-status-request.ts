import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the account status. */
export const StatusUpdateEnrollmentStatusRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusUpdateEnrollmentStatusRequest =
  | (typeof StatusUpdateEnrollmentStatusRequest)[keyof typeof StatusUpdateEnrollmentStatusRequest]
  | (string & {});

export const statusUpdateEnrollmentStatusRequestSchema: EnumSchema<StatusUpdateEnrollmentStatusRequest> =
  s.enumOf<StatusUpdateEnrollmentStatusRequest>(StatusUpdateEnrollmentStatusRequest);
