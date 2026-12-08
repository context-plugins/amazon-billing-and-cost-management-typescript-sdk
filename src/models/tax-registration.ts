import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoResponseSchema, type AdditionalInfoResponse } from "./additional-info-response.js";
import { addressSchema, type Address } from "./address.js";
import {
  registrationTypeTaxRegistrationSchema,
  type RegistrationTypeTaxRegistration,
} from "./registration-type-tax-registration.js";
import { sectorTaxRegistrationSchema, type SectorTaxRegistration } from "./sector-tax-registration.js";
import {
  statusAwsCostExplorerServiceOperationsApiSchema,
  type StatusAwsCostExplorerServiceOperationsApi,
} from "./status-aws-cost-explorer-service-operations-api.js";
import { taxDocumentMetadataSchema, type TaxDocumentMetadata } from "./tax-document-metadata.js";
import {
  taxRegistrationStatusReasonSchema,
  type TaxRegistrationStatusReason,
} from "./tax-registration-status-reason.js";

export type TaxRegistration = {
  /** Your tax registration unique identifier. */
  registrationId: string;
  /** Type of your tax registration. */
  registrationType: RegistrationTypeTaxRegistration;
  /** The legal name associated with your TRN registration. */
  legalName: string;
  /**
   * The status of your TRN. This can be either Verified, Pending, Deleted, or Rejected. If the
   * status is Rejected, see statusReason for the reason.
   */
  status: StatusAwsCostExplorerServiceOperationsApi;
  /**
   * The industry that describes your business. For business-to-business (B2B) customers, specify
   * Business. For business-to-consumer (B2C) customers, specify Individual. For
   * business-to-government (B2G), specify Government. Note that certain values may not applicable
   * for the request country. Please refer to country specific information in API document.
   */
  sector?: SectorTaxRegistration;
  /** The metadata for your tax document. */
  taxDocumentMetadatas?: TaxDocumentMetadata[];
  /** The email address to receive VAT invoices. */
  certifiedEmailId?: string;
  additionalTaxInformation?: AdditionalInfoResponse;
  statusReason?: TaxRegistrationStatusReason;
  legalAddress: Address;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationSchema: Schema<TaxRegistration> = s.object<TaxRegistration>(
  {
    registrationId: s.string(),
    registrationType: registrationTypeTaxRegistrationSchema,
    legalName: s.string(),
    status: statusAwsCostExplorerServiceOperationsApiSchema,
    sector: s.optional(s.lazy(() => sectorTaxRegistrationSchema)),
    taxDocumentMetadatas: s.optional(s.array(s.lazy(() => taxDocumentMetadataSchema))),
    certifiedEmailId: s.optional(s.string()),
    additionalTaxInformation: s.optional(s.lazy(() => additionalInfoResponseSchema)),
    statusReason: s.optional(s.lazy(() => taxRegistrationStatusReasonSchema)),
    legalAddress: addressSchema,
  },
  { additionalProperties: s.json() },
);
