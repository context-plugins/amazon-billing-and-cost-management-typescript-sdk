import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxRegistrationNumberTypeSchema,
  type TaxRegistrationNumberType,
} from "./tax-registration-number-type.js";

export type RomaniaAdditionalInfo = {
  /**
   * The tax registration number type. The value can be TaxRegistrationNumber or
   * LocalRegistrationNumber.
   */
  taxRegistrationNumberType: TaxRegistrationNumberType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const romaniaAdditionalInfoSchema: Schema<RomaniaAdditionalInfo> = s.object<RomaniaAdditionalInfo>(
  {
    taxRegistrationNumberType: taxRegistrationNumberTypeSchema,
  },
  { additionalProperties: s.json() },
);
