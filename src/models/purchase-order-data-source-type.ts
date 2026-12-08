import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of source for purchase order data. */
export const PurchaseOrderDataSourceType = {
  AssociatedPurchaseOrderRequired: "ASSOCIATED_PURCHASE_ORDER_REQUIRED",
  PurchaseOrderNotRequired: "PURCHASE_ORDER_NOT_REQUIRED",
} as const;
export type PurchaseOrderDataSourceType =
  | (typeof PurchaseOrderDataSourceType)[keyof typeof PurchaseOrderDataSourceType]
  | (string & {});

export const purchaseOrderDataSourceTypeSchema: EnumSchema<PurchaseOrderDataSourceType> =
  s.enumOf<PurchaseOrderDataSourceType>(PurchaseOrderDataSourceType);
