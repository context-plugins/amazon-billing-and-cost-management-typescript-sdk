import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of billing group. */
export const BillingGroupType = {
  Standard: "STANDARD",
  TransferBilling: "TRANSFER_BILLING",
} as const;
export type BillingGroupType = (typeof BillingGroupType)[keyof typeof BillingGroupType] | (string & {});

export const billingGroupTypeSchema: EnumSchema<BillingGroupType> =
  s.enumOf<BillingGroupType>(BillingGroupType);
