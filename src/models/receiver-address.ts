import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReceiverAddress = {
  /** The first line of the address. */
  addressLine1?: string;
  /** The second line of the address, if applicable. */
  addressLine2?: string;
  /** The third line of the address, if applicable. */
  addressLine3?: string;
  /** The district or country the address is located in. */
  districtOrCounty?: string;
  /** The city that the address is in. */
  city?: string;
  /** The state, region, or province the address is located. */
  stateOrRegion?: string;
  /** The country code for the country the address is in. */
  countryCode?: string;
  /** A unique company name. */
  companyName?: string;
  /** The postal code associated with the address. */
  postalCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiverAddressSchema: Schema<ReceiverAddress> = s.object<ReceiverAddress>(
  {
    addressLine1: s.optional(s.string()),
    addressLine2: s.optional(s.string()),
    addressLine3: s.optional(s.string()),
    districtOrCounty: s.optional(s.string()),
    city: s.optional(s.string()),
    stateOrRegion: s.optional(s.string()),
    countryCode: s.optional(s.string()),
    companyName: s.optional(s.string()),
    postalCode: s.optional(s.string()),
    _keysMap: {
      addressLine1: "AddressLine1",
      addressLine2: "AddressLine2",
      addressLine3: "AddressLine3",
      districtOrCounty: "DistrictOrCounty",
      city: "City",
      stateOrRegion: "StateOrRegion",
      countryCode: "CountryCode",
      companyName: "CompanyName",
      postalCode: "PostalCode",
    },
  },
  { additionalProperties: s.json() },
);
