import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";

export type SupplementalTaxRegistrationEntry = {
  /** The supplemental TRN unique identifier. */
  registrationId: string;
  /** Type of supplemental TRN. Currently, this can only be VAT. @default "VAT" */
  registrationType?: "VAT";
  /** The legal name associated with your TRN registration. */
  legalName: string;
  address: Address;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplementalTaxRegistrationEntrySchema: Schema<SupplementalTaxRegistrationEntry> =
  s.object<SupplementalTaxRegistrationEntry>(
    {
      registrationId: s.string(),
      registrationType: s.defaulted(s.literal("VAT"), "VAT"),
      legalName: s.string(),
      address: addressSchema,
    },
    { additionalProperties: s.json() },
  );
