import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxRegistrationEntrySchema, type TaxRegistrationEntry } from "./tax-registration-entry.js";

export type BatchPutTaxRegistrationRequest = {
  /** List of unique account identifiers. */
  accountIds: string[];
  taxRegistrationEntry: TaxRegistrationEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutTaxRegistrationRequestSchema: Schema<BatchPutTaxRegistrationRequest> =
  s.object<BatchPutTaxRegistrationRequest>(
    {
      accountIds: s.array(s.string()),
      taxRegistrationEntry: taxRegistrationEntrySchema,
    },
    { additionalProperties: s.json() },
  );
