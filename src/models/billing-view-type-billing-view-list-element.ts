import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of billing view. */
export const BillingViewTypeBillingViewListElement = {
  Primary: "PRIMARY",
  BillingGroup: "BILLING_GROUP",
  Custom: "CUSTOM",
  BillingTransfer: "BILLING_TRANSFER",
  BillingTransferShowback: "BILLING_TRANSFER_SHOWBACK",
} as const;
export type BillingViewTypeBillingViewListElement =
  | (typeof BillingViewTypeBillingViewListElement)[keyof typeof BillingViewTypeBillingViewListElement]
  | (string & {});

export const billingViewTypeBillingViewListElementSchema: EnumSchema<BillingViewTypeBillingViewListElement> =
  s.enumOf<BillingViewTypeBillingViewListElement>(BillingViewTypeBillingViewListElement);
