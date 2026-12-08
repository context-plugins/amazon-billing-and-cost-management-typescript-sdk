import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether you want a recommendation for standard or convertible reservations. */
export const OfferingClass = {
  Standard: "STANDARD",
  Convertible: "CONVERTIBLE",
} as const;
export type OfferingClass = (typeof OfferingClass)[keyof typeof OfferingClass] | (string & {});

export const offeringClassSchema: EnumSchema<OfferingClass> = s.enumOf<OfferingClass>(OfferingClass);
