import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the filter attribute. */
export const NameListBillEstimateLineItemsFilter = {
  UsageAccountId: "USAGE_ACCOUNT_ID",
  ServiceCode: "SERVICE_CODE",
  UsageType: "USAGE_TYPE",
  Operation: "OPERATION",
  Location: "LOCATION",
  LineItemType: "LINE_ITEM_TYPE",
} as const;
export type NameListBillEstimateLineItemsFilter =
  | (typeof NameListBillEstimateLineItemsFilter)[keyof typeof NameListBillEstimateLineItemsFilter]
  | (string & {});

export const nameListBillEstimateLineItemsFilterSchema: EnumSchema<NameListBillEstimateLineItemsFilter> =
  s.enumOf<NameListBillEstimateLineItemsFilter>(NameListBillEstimateLineItemsFilter);
