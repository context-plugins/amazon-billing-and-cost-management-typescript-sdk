import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property name. */
export const NameSavingsPlanOfferingProperty = {
  Region: "region",
  InstanceFamily: "instanceFamily",
} as const;
export type NameSavingsPlanOfferingProperty =
  | (typeof NameSavingsPlanOfferingProperty)[keyof typeof NameSavingsPlanOfferingProperty]
  | (string & {});

export const nameSavingsPlanOfferingPropertySchema: EnumSchema<NameSavingsPlanOfferingProperty> =
  s.enumOf<NameSavingsPlanOfferingProperty>(NameSavingsPlanOfferingProperty);
