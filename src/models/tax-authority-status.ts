import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of an invoice as reported to the tax authority. This captures scenarios where
 * an invoice may be cancelled after issuance.
 */
export const TaxAuthorityStatus = {
  Issued: "ISSUED",
  Cancelled: "CANCELLED",
} as const;
export type TaxAuthorityStatus = (typeof TaxAuthorityStatus)[keyof typeof TaxAuthorityStatus] | (string & {});

export const taxAuthorityStatusSchema: EnumSchema<TaxAuthorityStatus> =
  s.enumOf<TaxAuthorityStatus>(TaxAuthorityStatus);
