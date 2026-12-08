import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pricing rates to use for the estimate. */
export const RateType = {
  BeforeDiscounts: "BEFORE_DISCOUNTS",
  AfterDiscounts: "AFTER_DISCOUNTS",
  AfterDiscountsAndCommitments: "AFTER_DISCOUNTS_AND_COMMITMENTS",
} as const;
export type RateType = (typeof RateType)[keyof typeof RateType] | (string & {});

export const rateTypeSchema: EnumSchema<RateType> = s.enumOf<RateType>(RateType);
