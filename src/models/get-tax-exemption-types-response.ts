import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxExemptionTypeSchema, type TaxExemptionType } from "./tax-exemption-type.js";

export type GetTaxExemptionTypesResponse = {
  /** The supported types of tax exemptions. */
  taxExemptionTypes?: TaxExemptionType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxExemptionTypesResponseSchema: Schema<GetTaxExemptionTypesResponse> =
  s.object<GetTaxExemptionTypesResponse>(
    {
      taxExemptionTypes: s.optional(s.array(s.lazy(() => taxExemptionTypeSchema))),
    },
    { additionalProperties: s.json() },
  );
