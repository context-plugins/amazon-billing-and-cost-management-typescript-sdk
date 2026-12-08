import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BillingViewTypeListBillingViewsRequest = {
  Primary: "PRIMARY",
  BillingGroup: "BILLING_GROUP",
  Custom: "CUSTOM",
  BillingTransfer: "BILLING_TRANSFER",
  BillingTransferShowback: "BILLING_TRANSFER_SHOWBACK",
} as const;
export type BillingViewTypeListBillingViewsRequest =
  | (typeof BillingViewTypeListBillingViewsRequest)[keyof typeof BillingViewTypeListBillingViewsRequest]
  | (string & {});

export const billingViewTypeListBillingViewsRequestSchema: EnumSchema<BillingViewTypeListBillingViewsRequest> =
  s.enumOf<BillingViewTypeListBillingViewsRequest>(BillingViewTypeListBillingViewsRequest);
