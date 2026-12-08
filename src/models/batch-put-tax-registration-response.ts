import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutTaxRegistrationErrorSchema,
  type BatchPutTaxRegistrationError,
} from "./batch-put-tax-registration-error.js";
import { statusVariantOlutfcSchema, type StatusVariantOlutfc } from "./status-variant-olutfc.js";

export type BatchPutTaxRegistrationResponse = {
  /**
   * The status of your TRN stored in the system after processing. Based on the validation occurring
   * on the TRN, the status can be Verified, Pending or Rejected.
   */
  status?: StatusVariantOlutfc;
  /** List of errors for the accounts the TRN information could not be added or updated to. */
  errors: BatchPutTaxRegistrationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutTaxRegistrationResponseSchema: Schema<BatchPutTaxRegistrationResponse> =
  s.object<BatchPutTaxRegistrationResponse>(
    {
      status: s.optional(s.lazy(() => statusVariantOlutfcSchema)),
      errors: s.array(s.lazy(() => batchPutTaxRegistrationErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
