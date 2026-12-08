import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdditionalSchemaElement = {
  Resources: "RESOURCES",
  SplitCostAllocationData: "SPLIT_COST_ALLOCATION_DATA",
  ManualDiscountCompatibility: "MANUAL_DISCOUNT_COMPATIBILITY",
} as const;
export type AdditionalSchemaElement =
  | (typeof AdditionalSchemaElement)[keyof typeof AdditionalSchemaElement]
  | (string & {});

export const additionalSchemaElementSchema: EnumSchema<AdditionalSchemaElement> =
  s.enumOf<AdditionalSchemaElement>(AdditionalSchemaElement);
