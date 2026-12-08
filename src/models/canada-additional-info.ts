import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanadaAdditionalInfo = {
  /**
   * The provincial sales tax ID for your TRN in Canada. This parameter can represent the following:
   * Provincial sales tax ID number for British Columbia and Saskatchewan provinces Manitoba retail
   * sales tax ID number for Manitoba province Quebec sales tax ID number for Quebec province The
   * Tax Setting API only accepts this parameter if the TRN is specified for the previous provinces.
   * For other provinces, the Tax Settings API doesn't accept this parameter.
   */
  provincialSalesTaxId?: string;
  /**
   * The Quebec Sales Tax ID number. Leave blank if you do not have a Quebec Sales Tax ID number.
   */
  canadaQuebecSalesTaxNumber?: string;
  /**
   * Manitoba Retail Sales Tax ID number. Customers purchasing Amazon Web Services services for
   * resale in Manitoba must provide a valid Retail Sales Tax ID number for Manitoba. Leave this
   * blank if you do not have a Retail Sales Tax ID number in Manitoba or are not purchasing Amazon
   * Web Services services for resale.
   */
  canadaRetailSalesTaxNumber?: string;
  /**
   * The value for this parameter must be true if the provincialSalesTaxId value is provided for a
   * TRN in British Columbia, Saskatchewan, or Manitoba provinces. To claim a provincial sales tax
   * (PST) and retail sales tax (RST) reseller exemption, you must confirm that purchases from this
   * account were made for resale. Otherwise, remove the PST or RST number from the
   * provincialSalesTaxId parameter from your request.
   */
  isResellerAccount?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canadaAdditionalInfoSchema: Schema<CanadaAdditionalInfo> = s.object<CanadaAdditionalInfo>(
  {
    provincialSalesTaxId: s.optional(s.string()),
    canadaQuebecSalesTaxNumber: s.optional(s.string()),
    canadaRetailSalesTaxNumber: s.optional(s.string()),
    isResellerAccount: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
