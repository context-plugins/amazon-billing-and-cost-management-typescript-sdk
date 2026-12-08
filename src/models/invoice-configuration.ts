import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentTypeSchema, type AttachmentType } from "./attachment-type.js";
import {
  documentTypeInvoiceConfigurationSchema,
  type DocumentTypeInvoiceConfiguration,
} from "./document-type-invoice-configuration.js";

export type InvoiceConfiguration = {
  /** The e-invoice document types supported by the procurement portal. */
  documentTypes?: DocumentTypeInvoiceConfiguration[];
  /** The attachment types supported by the procurement portal for e-invoice delivery. */
  attachmentTypes?: AttachmentType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceConfigurationSchema: Schema<InvoiceConfiguration> = s.object<InvoiceConfiguration>(
  {
    documentTypes: s.optional(s.array(s.lazy(() => documentTypeInvoiceConfigurationSchema))),
    attachmentTypes: s.optional(s.array(s.lazy(() => attachmentTypeSchema))),
    _keysMap: {
      documentTypes: "DocumentTypes",
      attachmentTypes: "AttachmentTypes",
    },
  },
  { additionalProperties: s.json() },
);
