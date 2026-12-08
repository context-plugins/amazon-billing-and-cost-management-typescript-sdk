import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTypeSchema, type AddressType } from "./address-type.js";
import { addressSchema, type Address } from "./address.js";
import { jurisdictionSchema, type Jurisdiction } from "./jurisdiction.js";

export type AccountMetaData = {
  /** The Amazon Web Services accounts name. */
  accountName?: string;
  /** Seller information associated with the account. */
  seller?: string;
  address?: Address;
  /** The type of address associated with the legal profile. */
  addressType?: AddressType;
  /** Address roles associated with the account containing country code information. */
  addressRoleMap?: Record<string, Jurisdiction>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountMetaDataSchema: Schema<AccountMetaData> = s.object<AccountMetaData>(
  {
    accountName: s.optional(s.string()),
    seller: s.optional(s.string()),
    address: s.optional(s.lazy(() => addressSchema)),
    addressType: s.optional(s.lazy(() => addressTypeSchema)),
    addressRoleMap: s.optional(
      s.record(
        s.string(),
        s.lazy(() => jurisdictionSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
