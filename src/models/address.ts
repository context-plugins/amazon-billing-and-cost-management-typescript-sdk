import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Address = {
  /** The first line of the address. */
  addressLine1?: string;
  /** The second line of the address, if applicable. */
  addressLine2?: string;
  /**
   * The third line of the address, if applicable. Currently, the Tax Settings API accepts the
   * addressLine3 parameter only for Saudi Arabia. When you specify a TRN in Saudi Arabia, you must
   * enter the addressLine3 and specify the building number for the address. For example, you might
   * enter 1234.
   */
  addressLine3?: string;
  /**
   * The district or county the address is located. For addresses in Brazil, this parameter uses the
   * name of the neighborhood. When you set a TRN in Brazil, use districtOrCounty for the
   * neighborhood name.
   */
  districtOrCounty?: string;
  /** The city that the address is in. */
  city?: string;
  /**
   * The state, region, or province that the address is located. This field is only required for
   * Canada, India, United Arab Emirates, Romania, and Brazil (CPF). It is optional for all other
   * countries. If this is required for tax settings, use the same name as shown on the Tax Settings
   * page.
   */
  stateOrRegion?: string;
  /** The postal code associated with the address. */
  postalCode: string;
  /** The country code for the country that the address is in. */
  countryCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressSchema: Schema<Address> = s.object<Address>(
  {
    addressLine1: s.optional(s.string()),
    addressLine2: s.optional(s.string()),
    addressLine3: s.optional(s.string()),
    districtOrCounty: s.optional(s.string()),
    city: s.optional(s.string()),
    stateOrRegion: s.optional(s.string()),
    postalCode: s.string(),
    countryCode: s.string(),
  },
  { additionalProperties: s.json() },
);
