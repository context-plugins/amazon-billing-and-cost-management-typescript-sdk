import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusPutSupplementalTaxRegistrationResponseSchema,
  type StatusPutSupplementalTaxRegistrationResponse,
} from "./status-put-supplemental-tax-registration-response.js";

export type PutSupplementalTaxRegistrationResponse = {
  /** Unique authority ID for the supplemental TRN information that was stored. */
  authorityId: string;
  /**
   * The status of the supplemental TRN stored in the system after processing. Based on the
   * validation occurring on the TRN, the status can be Verified, Pending, Rejected, or Deleted.
   */
  status: StatusPutSupplementalTaxRegistrationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSupplementalTaxRegistrationResponseSchema: Schema<PutSupplementalTaxRegistrationResponse> =
  s.object<PutSupplementalTaxRegistrationResponse>(
    {
      authorityId: s.string(),
      status: statusPutSupplementalTaxRegistrationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
