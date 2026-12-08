import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account enrollment status. */
export const StatusAccountEnrollmentStatus = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusAccountEnrollmentStatus =
  | (typeof StatusAccountEnrollmentStatus)[keyof typeof StatusAccountEnrollmentStatus]
  | (string & {});

export const statusAccountEnrollmentStatusSchema: EnumSchema<StatusAccountEnrollmentStatus> =
  s.enumOf<StatusAccountEnrollmentStatus>(StatusAccountEnrollmentStatus);
