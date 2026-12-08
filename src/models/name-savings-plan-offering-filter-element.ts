import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter name. */
export const NameSavingsPlanOfferingFilterElement = {
  Region: "region",
  InstanceFamily: "instanceFamily",
} as const;
export type NameSavingsPlanOfferingFilterElement =
  | (typeof NameSavingsPlanOfferingFilterElement)[keyof typeof NameSavingsPlanOfferingFilterElement]
  | (string & {});

export const nameSavingsPlanOfferingFilterElementSchema: EnumSchema<NameSavingsPlanOfferingFilterElement> =
  s.enumOf<NameSavingsPlanOfferingFilterElement>(NameSavingsPlanOfferingFilterElement);
