import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GroupBy = {
  ProductName: "PRODUCT_NAME",
  BillingPeriod: "BILLING_PERIOD",
} as const;
export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy] | (string & {});

export const groupBySchema: EnumSchema<GroupBy> = s.enumOf<GroupBy>(GroupBy);
