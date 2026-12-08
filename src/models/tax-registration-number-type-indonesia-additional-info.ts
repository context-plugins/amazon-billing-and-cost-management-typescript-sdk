import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tax registration number type. */
export const TaxRegistrationNumberTypeIndonesiaAdditionalInfo = {
  Nik: "NIK",
  PassportNumber: "PassportNumber",
  Npwp: "NPWP",
  Nitku: "NITKU",
} as const;
export type TaxRegistrationNumberTypeIndonesiaAdditionalInfo =
  | (typeof TaxRegistrationNumberTypeIndonesiaAdditionalInfo)[keyof typeof TaxRegistrationNumberTypeIndonesiaAdditionalInfo]
  | (string & {});

export const taxRegistrationNumberTypeIndonesiaAdditionalInfoSchema: EnumSchema<TaxRegistrationNumberTypeIndonesiaAdditionalInfo> =
  s.enumOf<TaxRegistrationNumberTypeIndonesiaAdditionalInfo>(
    TaxRegistrationNumberTypeIndonesiaAdditionalInfo,
  );
