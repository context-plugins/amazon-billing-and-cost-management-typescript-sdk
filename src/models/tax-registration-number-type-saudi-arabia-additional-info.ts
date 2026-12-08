import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tax registration number type. */
export const TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo = {
  TaxRegistrationNumber: "TaxRegistrationNumber",
  TaxIdentificationNumber: "TaxIdentificationNumber",
  CommercialRegistrationNumber: "CommercialRegistrationNumber",
} as const;
export type TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo =
  | (typeof TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo)[keyof typeof TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo]
  | (string & {});

export const taxRegistrationNumberTypeSaudiArabiaAdditionalInfoSchema: EnumSchema<TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo> =
  s.enumOf<TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo>(
    TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo,
  );
