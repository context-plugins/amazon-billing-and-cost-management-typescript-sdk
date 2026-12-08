import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxRegistrationEntrySchema, type TaxRegistrationEntry } from "./tax-registration-entry.js";

export type PutTaxRegistrationRequest = {
  /** Your unique account identifier. */
  accountId?: string;
  taxRegistrationEntry: TaxRegistrationEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTaxRegistrationRequestSchema: Schema<PutTaxRegistrationRequest> =
  s.object<PutTaxRegistrationRequest>(
    {
      accountId: s.optional(s.string()),
      taxRegistrationEntry: taxRegistrationEntrySchema,
    },
    { additionalProperties: s.json() },
  );
