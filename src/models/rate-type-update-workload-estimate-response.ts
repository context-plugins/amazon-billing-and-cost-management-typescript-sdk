import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pricing rates used for the updated estimate. */
export const RateTypeUpdateWorkloadEstimateResponse = {
  BeforeDiscounts: "BEFORE_DISCOUNTS",
  AfterDiscounts: "AFTER_DISCOUNTS",
  AfterDiscountsAndCommitments: "AFTER_DISCOUNTS_AND_COMMITMENTS",
} as const;
export type RateTypeUpdateWorkloadEstimateResponse =
  | (typeof RateTypeUpdateWorkloadEstimateResponse)[keyof typeof RateTypeUpdateWorkloadEstimateResponse]
  | (string & {});

export const rateTypeUpdateWorkloadEstimateResponseSchema: EnumSchema<RateTypeUpdateWorkloadEstimateResponse> =
  s.enumOf<RateTypeUpdateWorkloadEstimateResponse>(RateTypeUpdateWorkloadEstimateResponse);
