import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationS3LocationSchema, type DestinationS3Location } from "./destination-s3-location.js";
import { taxDocumentMetadataSchema, type TaxDocumentMetadata } from "./tax-document-metadata.js";

export type GetTaxRegistrationDocumentRequest = {
  destinationS3Location?: DestinationS3Location;
  taxDocumentMetadata: TaxDocumentMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxRegistrationDocumentRequestSchema: Schema<GetTaxRegistrationDocumentRequest> =
  s.object<GetTaxRegistrationDocumentRequest>(
    {
      destinationS3Location: s.optional(s.lazy(() => destinationS3LocationSchema)),
      taxDocumentMetadata: taxDocumentMetadataSchema,
    },
    { additionalProperties: s.json() },
  );
