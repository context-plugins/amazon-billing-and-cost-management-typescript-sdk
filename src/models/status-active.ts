import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the billing group. Only one of the valid values can be used. */
export const StatusActive = {
  Active: "ACTIVE",
  PrimaryAccountMissing: "PRIMARY_ACCOUNT_MISSING",
  Pending: "PENDING",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
