import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the invoice receiver. */
export const ReceiverRoleInvoiceSummary = {
  Seller: "SELLER",
  Reseller: "RESELLER",
  Buyer: "BUYER",
} as const;
export type ReceiverRoleInvoiceSummary =
  | (typeof ReceiverRoleInvoiceSummary)[keyof typeof ReceiverRoleInvoiceSummary]
  | (string & {});

export const receiverRoleInvoiceSummarySchema: EnumSchema<ReceiverRoleInvoiceSummary> =
  s.enumOf<ReceiverRoleInvoiceSummary>(ReceiverRoleInvoiceSummary);
