import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The target account plan type. This makes it explicit about the change and latest value of the
 * accountPlanType.
 */
export const AccountPlanTypeUpgradeAccountPlanRequest = {
  Free: "FREE",
  Paid: "PAID",
} as const;
export type AccountPlanTypeUpgradeAccountPlanRequest =
  | (typeof AccountPlanTypeUpgradeAccountPlanRequest)[keyof typeof AccountPlanTypeUpgradeAccountPlanRequest]
  | (string & {});

export const accountPlanTypeUpgradeAccountPlanRequestSchema: EnumSchema<AccountPlanTypeUpgradeAccountPlanRequest> =
  s.enumOf<AccountPlanTypeUpgradeAccountPlanRequest>(AccountPlanTypeUpgradeAccountPlanRequest);
