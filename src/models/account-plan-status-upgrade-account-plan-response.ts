import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This indicates the latest state of the account plan within its lifecycle. */
export const AccountPlanStatusUpgradeAccountPlanResponse = {
  NotStarted: "NOT_STARTED",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type AccountPlanStatusUpgradeAccountPlanResponse =
  | (typeof AccountPlanStatusUpgradeAccountPlanResponse)[keyof typeof AccountPlanStatusUpgradeAccountPlanResponse]
  | (string & {});

export const accountPlanStatusUpgradeAccountPlanResponseSchema: EnumSchema<AccountPlanStatusUpgradeAccountPlanResponse> =
  s.enumOf<AccountPlanStatusUpgradeAccountPlanResponse>(AccountPlanStatusUpgradeAccountPlanResponse);
