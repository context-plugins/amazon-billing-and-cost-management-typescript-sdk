import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The plan type for the account. */
export const AccountPlanType = {
  Free: "FREE",
  Paid: "PAID",
} as const;
export type AccountPlanType = (typeof AccountPlanType)[keyof typeof AccountPlanType] | (string & {});

export const accountPlanTypeSchema: EnumSchema<AccountPlanType> = s.enumOf<AccountPlanType>(AccountPlanType);
