import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxRegistrationNumberTypeIndonesiaAdditionalInfoSchema,
  type TaxRegistrationNumberTypeIndonesiaAdditionalInfo,
} from "./tax-registration-number-type-indonesia-additional-info.js";

export type IndonesiaAdditionalInfo = {
  /** The tax registration number type. */
  taxRegistrationNumberType?: TaxRegistrationNumberTypeIndonesiaAdditionalInfo;
  /**
   * Exception code if you are designated by Directorate General of Taxation (DGT) as a VAT
   * collector, non-collected VAT, or VAT-exempt customer.
   */
  ppnExceptionDesignationCode?: string;
  /**
   * VAT-exempt customers have a Directorate General of Taxation (DGT) exemption letter or
   * certificate (Surat Keterangan Bebas) decision number. Non-collected VAT have a DGT letter or
   * certificate (Surat Keterangan Tidak Dipungut).
   */
  decisionNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indonesiaAdditionalInfoSchema: Schema<IndonesiaAdditionalInfo> =
  s.object<IndonesiaAdditionalInfo>(
    {
      taxRegistrationNumberType: s.optional(
        s.lazy(() => taxRegistrationNumberTypeIndonesiaAdditionalInfoSchema),
      ),
      ppnExceptionDesignationCode: s.optional(s.string()),
      decisionNumber: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
