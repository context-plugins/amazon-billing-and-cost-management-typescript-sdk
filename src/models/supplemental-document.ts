import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentTypeSupplementalDocumentSchema,
  type DocumentTypeSupplementalDocument,
} from "./document-type-supplemental-document.js";

export type SupplementalDocument = {
  /** The type of supplemental document. */
  documentType?: DocumentTypeSupplementalDocument;
  /** The ID of the supplemental document. */
  documentId?: string;
  /** The pre-signed URL to download invoice supplemental document. */
  documentUrl?: string;
  /** The pre-signed URL expiration date of invoice supplemental document. */
  documentUrlExpirationDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplementalDocumentSchema: Schema<SupplementalDocument> = s.object<SupplementalDocument>(
  {
    documentType: s.optional(s.lazy(() => documentTypeSupplementalDocumentSchema)),
    documentId: s.optional(s.string()),
    documentUrl: s.optional(s.string()),
    documentUrlExpirationDate: s.optional(s.string()),
    _keysMap: {
      documentType: "DocumentType",
      documentId: "DocumentId",
      documentUrl: "DocumentUrl",
      documentUrlExpirationDate: "DocumentUrlExpirationDate",
    },
  },
  { additionalProperties: s.json() },
);
