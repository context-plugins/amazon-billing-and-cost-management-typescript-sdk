import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSupplementalTaxRegistrationRequest = {
  /** The unique authority Id for the supplemental TRN information that needs to be deleted. */
  authorityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSupplementalTaxRegistrationRequestSchema: Schema<DeleteSupplementalTaxRegistrationRequest> =
  s.object<DeleteSupplementalTaxRegistrationRequest>(
    {
      authorityId: s.string(),
    },
    { additionalProperties: s.json() },
  );
