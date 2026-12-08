import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxExemptionDetailsSchema, type TaxExemptionDetails } from "./tax-exemption-details.js";

export type BatchGetTaxExemptionsResponse = {
  /** The tax exemption details map of accountId and tax exemption details. */
  taxExemptionDetailsMap?: Record<string, TaxExemptionDetails>;
  /** The list of accounts that failed to get tax exemptions. */
  failedAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTaxExemptionsResponseSchema: Schema<BatchGetTaxExemptionsResponse> =
  s.object<BatchGetTaxExemptionsResponse>(
    {
      taxExemptionDetailsMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => taxExemptionDetailsSchema),
        ),
      ),
      failedAccounts: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
