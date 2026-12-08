import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tax registration number type. The value can be TaxRegistrationNumber or
 * LocalRegistrationNumber.
 */
export const TaxRegistrationNumberType = {
  TaxRegistrationNumber: "TaxRegistrationNumber",
  LocalRegistrationNumber: "LocalRegistrationNumber",
} as const;
export type TaxRegistrationNumberType =
  | (typeof TaxRegistrationNumberType)[keyof typeof TaxRegistrationNumberType]
  | (string & {});

export const taxRegistrationNumberTypeSchema: EnumSchema<TaxRegistrationNumberType> =
  s.enumOf<TaxRegistrationNumberType>(TaxRegistrationNumberType);
