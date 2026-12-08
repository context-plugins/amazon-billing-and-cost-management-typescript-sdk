import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of address associated with the legal profile. */
export const AddressType = {
  TaxAddress: "TaxAddress",
  BillingAddress: "BillingAddress",
  ContactAddress: "ContactAddress",
} as const;
export type AddressType = (typeof AddressType)[keyof typeof AddressType] | (string & {});

export const addressTypeSchema: EnumSchema<AddressType> = s.enumOf<AddressType>(AddressType);
