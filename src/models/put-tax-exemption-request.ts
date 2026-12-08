import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authoritySchema, type Authority } from "./authority.js";
import { exemptionCertificateSchema, type ExemptionCertificate } from "./exemption-certificate.js";

export type PutTaxExemptionRequest = {
  /** The list of unique account identifiers. */
  accountIds: string[];
  authority: Authority;
  /** The exemption type. Use the supported tax exemption type description. */
  exemptionType: string;
  exemptionCertificate: ExemptionCertificate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTaxExemptionRequestSchema: Schema<PutTaxExemptionRequest> = s.object<PutTaxExemptionRequest>(
  {
    accountIds: s.array(s.string()),
    authority: authoritySchema,
    exemptionType: s.string(),
    exemptionCertificate: exemptionCertificateSchema,
  },
  { additionalProperties: s.json() },
);
