import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status for the account plan. */
export const AccountPlanStatus = {
  NotStarted: "NOT_STARTED",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type AccountPlanStatus = (typeof AccountPlanStatus)[keyof typeof AccountPlanStatus] | (string & {});

export const accountPlanStatusSchema: EnumSchema<AccountPlanStatus> =
  s.enumOf<AccountPlanStatus>(AccountPlanStatus);
