import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tax registration number type. The tax registration number type valid values are Business and
 * Individual.
 */
export const TaxRegistrationNumberTypeUzbekistanAdditionalInfo = {
  Business: "Business",
  Individual: "Individual",
} as const;
export type TaxRegistrationNumberTypeUzbekistanAdditionalInfo =
  | (typeof TaxRegistrationNumberTypeUzbekistanAdditionalInfo)[keyof typeof TaxRegistrationNumberTypeUzbekistanAdditionalInfo]
  | (string & {});

export const taxRegistrationNumberTypeUzbekistanAdditionalInfoSchema: EnumSchema<TaxRegistrationNumberTypeUzbekistanAdditionalInfo> =
  s.enumOf<TaxRegistrationNumberTypeUzbekistanAdditionalInfo>(
    TaxRegistrationNumberTypeUzbekistanAdditionalInfo,
  );
