import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoResponseSchema, type AdditionalInfoResponse } from "./additional-info-response.js";
import { jurisdictionSchema, type Jurisdiction } from "./jurisdiction.js";
import { registrationTypeSchema, type RegistrationType } from "./registration-type.js";
import { sectorSchema, type Sector } from "./sector.js";
import {
  statusAwsCostExplorerServiceOperationsApiSchema,
  type StatusAwsCostExplorerServiceOperationsApi,
} from "./status-aws-cost-explorer-service-operations-api.js";
import { taxDocumentMetadataSchema, type TaxDocumentMetadata } from "./tax-document-metadata.js";
import {
  taxRegistrationStatusReasonSchema,
  type TaxRegistrationStatusReason,
} from "./tax-registration-status-reason.js";

export type TaxRegistrationWithJurisdiction = {
  /** Your tax registration unique identifier. */
  registrationId: string;
  /** The type of your tax registration. This can be either VAT or GST. */
  registrationType: RegistrationType;
  /** The legal name associated with your TRN information. */
  legalName: string;
  /**
   * The status of your TRN. This can be either Verified, Pending, Deleted, or Rejected. If the
   * status is Rejected, see statusReason for the reason.
   */
  status: StatusAwsCostExplorerServiceOperationsApi;
  /**
   * The industry that describes your business. For business-to-business (B2B) customers, specify
   * Business. For business-to-consumer (B2C) customers, specify Individual. For
   * business-to-government (B2G), specify Government.Note that certain values may not applicable
   * for the request country. Please refer to country specific information in API document.
   */
  sector?: Sector;
  /** The metadata for your tax document. */
  taxDocumentMetadatas?: TaxDocumentMetadata[];
  /** The email address to receive VAT invoices. */
  certifiedEmailId?: string;
  additionalTaxInformation?: AdditionalInfoResponse;
  statusReason?: TaxRegistrationStatusReason;
  jurisdiction: Jurisdiction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationWithJurisdictionSchema: Schema<TaxRegistrationWithJurisdiction> =
  s.object<TaxRegistrationWithJurisdiction>(
    {
      registrationId: s.string(),
      registrationType: registrationTypeSchema,
      legalName: s.string(),
      status: statusAwsCostExplorerServiceOperationsApiSchema,
      sector: s.optional(s.lazy(() => sectorSchema)),
      taxDocumentMetadatas: s.optional(s.array(s.lazy(() => taxDocumentMetadataSchema))),
      certifiedEmailId: s.optional(s.string()),
      additionalTaxInformation: s.optional(s.lazy(() => additionalInfoResponseSchema)),
      statusReason: s.optional(s.lazy(() => taxRegistrationStatusReasonSchema)),
      jurisdiction: jurisdictionSchema,
    },
    { additionalProperties: s.json() },
  );
