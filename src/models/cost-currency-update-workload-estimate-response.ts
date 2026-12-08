import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the updated estimated cost. */
export const CostCurrencyUpdateWorkloadEstimateResponse = {
  Usd: "USD",
} as const;
export type CostCurrencyUpdateWorkloadEstimateResponse =
  | (typeof CostCurrencyUpdateWorkloadEstimateResponse)[keyof typeof CostCurrencyUpdateWorkloadEstimateResponse]
  | (string & {});

export const costCurrencyUpdateWorkloadEstimateResponseSchema: EnumSchema<CostCurrencyUpdateWorkloadEstimateResponse> =
  s.enumOf<CostCurrencyUpdateWorkloadEstimateResponse>(CostCurrencyUpdateWorkloadEstimateResponse);
