import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BillingGroupTypeListBillingGroupsFilter = {
  Standard: "STANDARD",
  TransferBilling: "TRANSFER_BILLING",
} as const;
export type BillingGroupTypeListBillingGroupsFilter =
  | (typeof BillingGroupTypeListBillingGroupsFilter)[keyof typeof BillingGroupTypeListBillingGroupsFilter]
  | (string & {});

export const billingGroupTypeListBillingGroupsFilterSchema: EnumSchema<BillingGroupTypeListBillingGroupsFilter> =
  s.enumOf<BillingGroupTypeListBillingGroupsFilter>(BillingGroupTypeListBillingGroupsFilter);
