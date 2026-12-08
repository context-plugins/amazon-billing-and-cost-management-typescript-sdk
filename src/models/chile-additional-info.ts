import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentTypeSchema, type DocumentType } from "./document-type.js";

export type ChileAdditionalInfo = {
  /** The type of tax document. For Chile, this can be Invoice or Receipt. */
  documentType?: DocumentType;
  /**
   * The business activity code of the taxpayer in Chile. This must be the activity code shown on
   * your SII (Servicio de Impuestos Internos) tax profile. For the list of valid activity codes,
   * see SII activity codes.
   */
  businessActivity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chileAdditionalInfoSchema: Schema<ChileAdditionalInfo> = s.object<ChileAdditionalInfo>(
  {
    documentType: s.optional(s.lazy(() => documentTypeSchema)),
    businessActivity: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
