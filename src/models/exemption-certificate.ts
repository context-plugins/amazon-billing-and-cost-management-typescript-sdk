import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExemptionCertificate = {
  /** The exemption certificate file name. */
  documentName: string;
  /** The exemption certificate file content. */
  documentFile: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exemptionCertificateSchema: Schema<ExemptionCertificate> = s.object<ExemptionCertificate>(
  {
    documentName: s.string(),
    documentFile: s.string(),
  },
  { additionalProperties: s.json() },
);
