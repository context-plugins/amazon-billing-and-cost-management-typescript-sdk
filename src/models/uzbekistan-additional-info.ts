import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxRegistrationNumberTypeUzbekistanAdditionalInfoSchema,
  type TaxRegistrationNumberTypeUzbekistanAdditionalInfo,
} from "./tax-registration-number-type-uzbekistan-additional-info.js";

export type UzbekistanAdditionalInfo = {
  /**
   * The tax registration number type. The tax registration number type valid values are Business
   * and Individual.
   */
  taxRegistrationNumberType?: TaxRegistrationNumberTypeUzbekistanAdditionalInfo;
  /** The unique 12-digit number issued to identify VAT-registered identities in Uzbekistan. */
  vatRegistrationNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uzbekistanAdditionalInfoSchema: Schema<UzbekistanAdditionalInfo> =
  s.object<UzbekistanAdditionalInfo>(
    {
      taxRegistrationNumberType: s.optional(
        s.lazy(() => taxRegistrationNumberTypeUzbekistanAdditionalInfoSchema),
      ),
      vatRegistrationNumber: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
