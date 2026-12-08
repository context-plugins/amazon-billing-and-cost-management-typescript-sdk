import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceTaxCode = {
  Consultancy: "Consultancy",
  DigitalServiceAndElectronicMedium: "Digital Service And Electronic Medium",
  ItServices: "IT Services",
  TrainingOrCoaching: "Training Or Coaching",
} as const;
export type ServiceTaxCode = (typeof ServiceTaxCode)[keyof typeof ServiceTaxCode] | (string & {});

export const serviceTaxCodeSchema: EnumSchema<ServiceTaxCode> = s.enumOf<ServiceTaxCode>(ServiceTaxCode);
