import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxRegistrationNumberTypeSaudiArabiaAdditionalInfoSchema,
  type TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo,
} from "./tax-registration-number-type-saudi-arabia-additional-info.js";

export type SaudiArabiaAdditionalInfo = {
  /** The tax registration number type. */
  taxRegistrationNumberType?: TaxRegistrationNumberTypeSaudiArabiaAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const saudiArabiaAdditionalInfoSchema: Schema<SaudiArabiaAdditionalInfo> =
  s.object<SaudiArabiaAdditionalInfo>(
    {
      taxRegistrationNumberType: s.optional(
        s.lazy(() => taxRegistrationNumberTypeSaudiArabiaAdditionalInfoSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
