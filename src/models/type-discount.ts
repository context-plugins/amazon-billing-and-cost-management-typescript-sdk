import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new pricing rule type. */
export const TypeDiscount = {
  Markup: "MARKUP",
  Discount: "DISCOUNT",
  Tiering: "TIERING",
} as const;
export type TypeDiscount = (typeof TypeDiscount)[keyof typeof TypeDiscount] | (string & {});

export const typeDiscountSchema: EnumSchema<TypeDiscount> = s.enumOf<TypeDiscount>(TypeDiscount);
