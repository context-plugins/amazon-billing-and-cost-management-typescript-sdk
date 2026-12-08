import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of your TRN. */
export const StatusSupplementalTaxRegistration = {
  Verified: "Verified",
  Pending: "Pending",
  Deleted: "Deleted",
  Rejected: "Rejected",
} as const;
export type StatusSupplementalTaxRegistration =
  | (typeof StatusSupplementalTaxRegistration)[keyof typeof StatusSupplementalTaxRegistration]
  | (string & {});

export const statusSupplementalTaxRegistrationSchema: EnumSchema<StatusSupplementalTaxRegistration> =
  s.enumOf<StatusSupplementalTaxRegistration>(StatusSupplementalTaxRegistration);
