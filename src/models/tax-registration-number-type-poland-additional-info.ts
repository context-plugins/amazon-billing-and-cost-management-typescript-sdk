import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tax registration number type. Valid values are EUTaxRegistrationNumber,
 * LocalTaxRegistrationNumber, or LocalRegistrationNumber.
 */
export const TaxRegistrationNumberTypePolandAdditionalInfo = {
  EuTaxRegistrationNumber: "EUTaxRegistrationNumber",
  LocalTaxRegistrationNumber: "LocalTaxRegistrationNumber",
  LocalRegistrationNumber: "LocalRegistrationNumber",
} as const;
export type TaxRegistrationNumberTypePolandAdditionalInfo =
  | (typeof TaxRegistrationNumberTypePolandAdditionalInfo)[keyof typeof TaxRegistrationNumberTypePolandAdditionalInfo]
  | (string & {});

export const taxRegistrationNumberTypePolandAdditionalInfoSchema: EnumSchema<TaxRegistrationNumberTypePolandAdditionalInfo> =
  s.enumOf<TaxRegistrationNumberTypePolandAdditionalInfo>(TaxRegistrationNumberTypePolandAdditionalInfo);
