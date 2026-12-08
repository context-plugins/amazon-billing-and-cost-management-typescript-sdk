import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the attestation. Valid values are PENDING_REVIEW, PENDING_C_LEVEL_APPROVAL,
 * PENDING_CANCELLATION, REJECTED, CANCELLED, and DISBURSED. The values DISBURSED, REJECTED, and
 * CANCELLED are terminal. The other values indicate the attestation is still in progress.
 */
export const AttestationStatus = {
  PendingReview: "PENDING_REVIEW",
  PendingCLevelApproval: "PENDING_C_LEVEL_APPROVAL",
  PendingCancellation: "PENDING_CANCELLATION",
  Rejected: "REJECTED",
  Cancelled: "CANCELLED",
  Disbursed: "DISBURSED",
} as const;
export type AttestationStatus = (typeof AttestationStatus)[keyof typeof AttestationStatus] | (string & {});

export const attestationStatusSchema: EnumSchema<AttestationStatus> =
  s.enumOf<AttestationStatus>(AttestationStatus);
