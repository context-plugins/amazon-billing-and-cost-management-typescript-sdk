import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supplementalTaxRegistrationEntrySchema,
  type SupplementalTaxRegistrationEntry,
} from "./supplemental-tax-registration-entry.js";

export type PutSupplementalTaxRegistrationRequest = {
  taxRegistrationEntry: SupplementalTaxRegistrationEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSupplementalTaxRegistrationRequestSchema: Schema<PutSupplementalTaxRegistrationRequest> =
  s.object<PutSupplementalTaxRegistrationRequest>(
    {
      taxRegistrationEntry: supplementalTaxRegistrationEntrySchema,
    },
    { additionalProperties: s.json() },
  );
