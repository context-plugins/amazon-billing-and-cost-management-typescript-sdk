import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pricing rates used for the estimate. */
export const RateTypeVariantExqome = {
  BeforeDiscounts: "BEFORE_DISCOUNTS",
  AfterDiscounts: "AFTER_DISCOUNTS",
  AfterDiscountsAndCommitments: "AFTER_DISCOUNTS_AND_COMMITMENTS",
} as const;
export type RateTypeVariantExqome =
  | (typeof RateTypeVariantExqome)[keyof typeof RateTypeVariantExqome]
  | (string & {});

export const rateTypeVariantExqomeSchema: EnumSchema<RateTypeVariantExqome> =
  s.enumOf<RateTypeVariantExqome>(RateTypeVariantExqome);
