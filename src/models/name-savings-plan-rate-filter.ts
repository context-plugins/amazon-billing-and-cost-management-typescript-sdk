import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter name. */
export const NameSavingsPlanRateFilter = {
  Region: "region",
  InstanceType: "instanceType",
  ProductDescription: "productDescription",
  Tenancy: "tenancy",
  ProductType: "productType",
  ServiceCode: "serviceCode",
  UsageType: "usageType",
  Operation: "operation",
} as const;
export type NameSavingsPlanRateFilter =
  | (typeof NameSavingsPlanRateFilter)[keyof typeof NameSavingsPlanRateFilter]
  | (string & {});

export const nameSavingsPlanRateFilterSchema: EnumSchema<NameSavingsPlanRateFilter> =
  s.enumOf<NameSavingsPlanRateFilter>(NameSavingsPlanRateFilter);
