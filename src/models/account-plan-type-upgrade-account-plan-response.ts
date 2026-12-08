import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of plan for the account. */
export const AccountPlanTypeUpgradeAccountPlanResponse = {
  Free: "FREE",
  Paid: "PAID",
} as const;
export type AccountPlanTypeUpgradeAccountPlanResponse =
  | (typeof AccountPlanTypeUpgradeAccountPlanResponse)[keyof typeof AccountPlanTypeUpgradeAccountPlanResponse]
  | (string & {});

export const accountPlanTypeUpgradeAccountPlanResponseSchema: EnumSchema<AccountPlanTypeUpgradeAccountPlanResponse> =
  s.enumOf<AccountPlanTypeUpgradeAccountPlanResponse>(AccountPlanTypeUpgradeAccountPlanResponse);
