import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantOlutfcSchema, type StatusVariantOlutfc } from "./status-variant-olutfc.js";

export type PutTaxRegistrationResponse = {
  /**
   * The status of your TRN stored in the system after processing. Based on the validation occurring
   * on the TRN, the status can be Verified, Pending or Rejected.
   */
  status?: StatusVariantOlutfc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTaxRegistrationResponseSchema: Schema<PutTaxRegistrationResponse> =
  s.object<PutTaxRegistrationResponse>(
    {
      status: s.optional(s.lazy(() => statusVariantOlutfcSchema)),
    },
    { additionalProperties: s.json() },
  );
