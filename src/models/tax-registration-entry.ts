import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoRequestSchema, type AdditionalInfoRequest } from "./additional-info-request.js";
import { addressSchema, type Address } from "./address.js";
import {
  registrationTypeTaxRegistrationEntrySchema,
  type RegistrationTypeTaxRegistrationEntry,
} from "./registration-type-tax-registration-entry.js";
import { sectorSchema, type Sector } from "./sector.js";
import { verificationDetailsSchema, type VerificationDetails } from "./verification-details.js";

export type TaxRegistrationEntry = {
  /** Your tax registration unique identifier. */
  registrationId: string;
  /** Your tax registration type. This can be either VAT or GST. */
  registrationType: RegistrationTypeTaxRegistrationEntry;
  /**
   * The legal name associated with your TRN. If you're setting a TRN in Brazil, you don't need to
   * specify the legal name. For TRNs in other countries, you must specify the legal name.
   */
  legalName?: string;
  legalAddress?: Address;
  /**
   * The industry that describes your business. For business-to-business (B2B) customers, specify
   * Business. For business-to-consumer (B2C) customers, specify Individual. For
   * business-to-government (B2G), specify Government.Note that certain values may not applicable
   * for the request country. Please refer to country specific information in API document.
   */
  sector?: Sector;
  additionalTaxInformation?: AdditionalInfoRequest;
  verificationDetails?: VerificationDetails;
  /** The email address to receive VAT invoices. */
  certifiedEmailId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationEntrySchema: Schema<TaxRegistrationEntry> = s.object<TaxRegistrationEntry>(
  {
    registrationId: s.string(),
    registrationType: registrationTypeTaxRegistrationEntrySchema,
    legalName: s.optional(s.string()),
    legalAddress: s.optional(s.lazy(() => addressSchema)),
    sector: s.optional(s.lazy(() => sectorSchema)),
    additionalTaxInformation: s.optional(s.lazy(() => additionalInfoRequestSchema)),
    verificationDetails: s.optional(s.lazy(() => verificationDetailsSchema)),
    certifiedEmailId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
