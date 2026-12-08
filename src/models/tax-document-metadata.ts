import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxDocumentMetadata = {
  /**
   * The tax document access token, which contains information that the Tax Settings API uses to
   * locate the tax document. If you update your tax registration, the existing
   * taxDocumentAccessToken won't be valid. To get the latest token, call the GetTaxRegistration or
   * ListTaxRegistrations API operation. This token is valid for 24 hours.
   */
  taxDocumentAccessToken: string;
  /** The name of your tax document. */
  taxDocumentName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxDocumentMetadataSchema: Schema<TaxDocumentMetadata> = s.object<TaxDocumentMetadata>(
  {
    taxDocumentAccessToken: s.string(),
    taxDocumentName: s.string(),
  },
  { additionalProperties: s.json() },
);
