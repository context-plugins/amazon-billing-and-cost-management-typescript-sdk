import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxExemptionDetailsSchema, type TaxExemptionDetails } from "./tax-exemption-details.js";

export type ListTaxExemptionsResponse = {
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** The tax exemption details map of accountId and tax exemption details. */
  taxExemptionDetailsMap?: Record<string, TaxExemptionDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaxExemptionsResponseSchema: Schema<ListTaxExemptionsResponse> =
  s.object<ListTaxExemptionsResponse>(
    {
      nextToken: s.optional(s.string()),
      taxExemptionDetailsMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => taxExemptionDetailsSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
