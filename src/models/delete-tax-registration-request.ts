import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTaxRegistrationRequest = {
  /**
   * Unique account identifier for the TRN information that needs to be deleted. If this isn't
   * passed, the account ID corresponding to the credentials of the API caller will be used for this
   * parameter.
   */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTaxRegistrationRequestSchema: Schema<DeleteTaxRegistrationRequest> =
  s.object<DeleteTaxRegistrationRequest>(
    {
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
