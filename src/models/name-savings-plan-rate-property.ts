import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property name. */
export const NameSavingsPlanRateProperty = {
  Region: "region",
  InstanceType: "instanceType",
  InstanceFamily: "instanceFamily",
  ProductDescription: "productDescription",
  Tenancy: "tenancy",
} as const;
export type NameSavingsPlanRateProperty =
  | (typeof NameSavingsPlanRateProperty)[keyof typeof NameSavingsPlanRateProperty]
  | (string & {});

export const nameSavingsPlanRatePropertySchema: EnumSchema<NameSavingsPlanRateProperty> =
  s.enumOf<NameSavingsPlanRateProperty>(NameSavingsPlanRateProperty);
