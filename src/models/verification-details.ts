import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxRegistrationDocumentSchema, type TaxRegistrationDocument } from "./tax-registration-document.js";

export type VerificationDetails = {
  /** Date of birth to verify your submitted TRN. Use the YYYY-MM-DD format. */
  dateOfBirth?: string;
  /**
   * The tax registration document, which is required for specific countries such as Bangladesh,
   * Kenya, South Korea and Spain.
   */
  taxRegistrationDocuments?: TaxRegistrationDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verificationDetailsSchema: Schema<VerificationDetails> = s.object<VerificationDetails>(
  {
    dateOfBirth: s.optional(s.string()),
    taxRegistrationDocuments: s.optional(s.array(s.lazy(() => taxRegistrationDocumentSchema))),
  },
  { additionalProperties: s.json() },
);
