import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxRegistrationNumberTypePolandAdditionalInfoSchema,
  type TaxRegistrationNumberTypePolandAdditionalInfo,
} from "./tax-registration-number-type-poland-additional-info.js";

export type PolandAdditionalInfo = {
  /**
   * The individual tax registration number (NIP). Individual NIP is valid for other taxes excluding
   * VAT purposes.
   */
  individualRegistrationNumber?: string;
  /**
   * True if your business is a member of a VAT group with a NIP active for VAT purposes. Otherwise,
   * this is false.
   */
  isGroupVatEnabled?: boolean;
  /**
   * The tax registration number type. Valid values are EUTaxRegistrationNumber,
   * LocalTaxRegistrationNumber, or LocalRegistrationNumber.
   */
  taxRegistrationNumberType?: TaxRegistrationNumberTypePolandAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const polandAdditionalInfoSchema: Schema<PolandAdditionalInfo> = s.object<PolandAdditionalInfo>(
  {
    individualRegistrationNumber: s.optional(s.string()),
    isGroupVatEnabled: s.optional(s.boolean()),
    taxRegistrationNumberType: s.optional(s.lazy(() => taxRegistrationNumberTypePolandAdditionalInfoSchema)),
  },
  { additionalProperties: s.json() },
);
