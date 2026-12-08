import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TerminateRecommendationDetail = {
  /** The estimated savings that result from modification, on a monthly basis. */
  estimatedMonthlySavings?: string;
  /** The currency code that Amazon Web Services used to calculate the costs for this instance. */
  currencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateRecommendationDetailSchema: Schema<TerminateRecommendationDetail> =
  s.object<TerminateRecommendationDetail>(
    {
      estimatedMonthlySavings: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      _keysMap: {
        estimatedMonthlySavings: "EstimatedMonthlySavings",
        currencyCode: "CurrencyCode",
      },
    },
    { additionalProperties: s.json() },
  );
