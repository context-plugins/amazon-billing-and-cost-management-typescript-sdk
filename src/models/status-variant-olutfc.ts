import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of your TRN stored in the system after processing. Based on the validation occurring
 * on the TRN, the status can be Verified, Pending or Rejected.
 */
export const StatusVariantOlutfc = {
  Verified: "Verified",
  Pending: "Pending",
  Deleted: "Deleted",
  Rejected: "Rejected",
} as const;
export type StatusVariantOlutfc =
  | (typeof StatusVariantOlutfc)[keyof typeof StatusVariantOlutfc]
  | (string & {});

export const statusVariantOlutfcSchema: EnumSchema<StatusVariantOlutfc> =
  s.enumOf<StatusVariantOlutfc>(StatusVariantOlutfc);
