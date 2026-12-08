import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import {
  statusSupplementalTaxRegistrationSchema,
  type StatusSupplementalTaxRegistration,
} from "./status-supplemental-tax-registration.js";

export type SupplementalTaxRegistration = {
  /** The supplemental TRN unique identifier. */
  registrationId: string;
  /** Type of supplemental TRN. Currently, this can only be VAT. @default "VAT" */
  registrationType?: "VAT";
  /** The legal name associated with your TRN registration. */
  legalName: string;
  address: Address;
  /** Unique authority ID for the supplemental TRN. */
  authorityId: string;
  /** The status of your TRN. */
  status: StatusSupplementalTaxRegistration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplementalTaxRegistrationSchema: Schema<SupplementalTaxRegistration> =
  s.object<SupplementalTaxRegistration>(
    {
      registrationId: s.string(),
      registrationType: s.defaulted(s.literal("VAT"), "VAT"),
      legalName: s.string(),
      address: addressSchema,
      authorityId: s.string(),
      status: statusSupplementalTaxRegistrationSchema,
    },
    { additionalProperties: s.json() },
  );
