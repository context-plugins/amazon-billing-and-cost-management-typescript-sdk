import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the supplemental TRN stored in the system after processing. Based on the validation
 * occurring on the TRN, the status can be Verified, Pending, Rejected, or Deleted.
 */
export const StatusPutSupplementalTaxRegistrationResponse = {
  Verified: "Verified",
  Pending: "Pending",
  Deleted: "Deleted",
  Rejected: "Rejected",
} as const;
export type StatusPutSupplementalTaxRegistrationResponse =
  | (typeof StatusPutSupplementalTaxRegistrationResponse)[keyof typeof StatusPutSupplementalTaxRegistrationResponse]
  | (string & {});

export const statusPutSupplementalTaxRegistrationResponseSchema: EnumSchema<StatusPutSupplementalTaxRegistrationResponse> =
  s.enumOf<StatusPutSupplementalTaxRegistrationResponse>(StatusPutSupplementalTaxRegistrationResponse);
