import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteTaxRegistrationErrorSchema,
  type BatchDeleteTaxRegistrationError,
} from "./batch-delete-tax-registration-error.js";

export type BatchDeleteTaxRegistrationResponse = {
  /** The list of errors for the accounts the TRN information could not be deleted for. */
  errors: BatchDeleteTaxRegistrationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteTaxRegistrationResponseSchema: Schema<BatchDeleteTaxRegistrationResponse> =
  s.object<BatchDeleteTaxRegistrationResponse>(
    {
      errors: s.array(s.lazy(() => batchDeleteTaxRegistrationErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
