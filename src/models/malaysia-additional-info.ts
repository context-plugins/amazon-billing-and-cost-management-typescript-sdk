import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceTaxCodeSchema, type ServiceTaxCode } from "./service-tax-code.js";

export type MalaysiaAdditionalInfo = {
  /** List of service tax codes for your TRN in Malaysia. */
  serviceTaxCodes?: ServiceTaxCode[];
  /**
   * The tax information number in Malaysia. For individual, you can specify the
   * taxInformationNumber in MalaysiaAdditionalInfo with NRIC type, and a valid MyKad or NRIC
   * number. For business resellers, you must specify a businessRegistrationNumber and
   * taxInformationNumber in MalaysiaAdditionalInfo with a sales and service tax (SST) type and a
   * valid SST number. For business resellers with service codes, you must specify
   * businessRegistrationNumber, taxInformationNumber, and distinct serviceTaxCodes in
   * MalaysiaAdditionalInfo with a SST type and valid sales and service tax (SST) number. By using
   * this A
   */
  taxInformationNumber?: string;
  /**
   * The tax registration number (TRN) in Malaysia. For individual, you can specify the
   * taxInformationNumber in MalaysiaAdditionalInfo with NRIC type, and a valid MyKad or NRIC
   * number. For business, you must specify a businessRegistrationNumber in MalaysiaAdditionalInfo
   * with a TIN type and tax identification number. For business resellers, you must specify a
   * businessRegistrationNumber and taxInformationNumber in MalaysiaAdditionalInfo with a sales and
   * service tax (SST) type and a valid SST number. For business resellers with service codes, you
   * must specify businessRegistrationNumber, taxInformation
   */
  businessRegistrationNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const malaysiaAdditionalInfoSchema: Schema<MalaysiaAdditionalInfo> = s.object<MalaysiaAdditionalInfo>(
  {
    serviceTaxCodes: s.optional(s.array(s.lazy(() => serviceTaxCodeSchema))),
    taxInformationNumber: s.optional(s.string()),
    businessRegistrationNumber: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
