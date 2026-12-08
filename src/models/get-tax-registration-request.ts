import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTaxRegistrationRequest = {
  /** Your unique account identifier. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxRegistrationRequestSchema: Schema<GetTaxRegistrationRequest> =
  s.object<GetTaxRegistrationRequest>(
    {
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
