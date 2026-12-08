import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter name. */
export const NameSavingsPlanOfferingRateFilterElement = {
  Region: "region",
  InstanceFamily: "instanceFamily",
  InstanceType: "instanceType",
  ProductDescription: "productDescription",
  Tenancy: "tenancy",
  ProductId: "productId",
} as const;
export type NameSavingsPlanOfferingRateFilterElement =
  | (typeof NameSavingsPlanOfferingRateFilterElement)[keyof typeof NameSavingsPlanOfferingRateFilterElement]
  | (string & {});

export const nameSavingsPlanOfferingRateFilterElementSchema: EnumSchema<NameSavingsPlanOfferingRateFilterElement> =
  s.enumOf<NameSavingsPlanOfferingRateFilterElement>(NameSavingsPlanOfferingRateFilterElement);
