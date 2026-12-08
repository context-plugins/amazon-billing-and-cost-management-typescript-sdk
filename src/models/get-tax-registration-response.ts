import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxRegistrationSchema, type TaxRegistration } from "./tax-registration.js";

export type GetTaxRegistrationResponse = {
  taxRegistration?: TaxRegistration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxRegistrationResponseSchema: Schema<GetTaxRegistrationResponse> =
  s.object<GetTaxRegistrationResponse>(
    {
      taxRegistration: s.optional(s.lazy(() => taxRegistrationSchema)),
    },
    { additionalProperties: s.json() },
  );
