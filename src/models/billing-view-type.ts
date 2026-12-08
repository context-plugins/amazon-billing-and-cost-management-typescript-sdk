import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of billing group. */
export const BillingViewType = {
  Primary: "PRIMARY",
  BillingGroup: "BILLING_GROUP",
  Custom: "CUSTOM",
  BillingTransfer: "BILLING_TRANSFER",
  BillingTransferShowback: "BILLING_TRANSFER_SHOWBACK",
} as const;
export type BillingViewType = (typeof BillingViewType)[keyof typeof BillingViewType] | (string & {});

export const billingViewTypeSchema: EnumSchema<BillingViewType> = s.enumOf<BillingViewType>(BillingViewType);
