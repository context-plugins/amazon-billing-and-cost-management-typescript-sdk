import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the multiplier. A value of PERCENTAGE applies a percentage of a value. A value of
 * CURRENCY_AMOUNT applies a currency amount per unit of attestation input. The terms of the
 * contract define this value.
 */
export const MultiplierType = {
  Percentage: "PERCENTAGE",
  CurrencyAmount: "CURRENCY_AMOUNT",
} as const;
export type MultiplierType = (typeof MultiplierType)[keyof typeof MultiplierType] | (string & {});

export const multiplierTypeSchema: EnumSchema<MultiplierType> = s.enumOf<MultiplierType>(MultiplierType);
