import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pricing rule. */
export const TypeMarkup = {
  Markup: "MARKUP",
  Discount: "DISCOUNT",
  Tiering: "TIERING",
} as const;
export type TypeMarkup = (typeof TypeMarkup)[keyof typeof TypeMarkup] | (string & {});

export const typeMarkupSchema: EnumSchema<TypeMarkup> = s.enumOf<TypeMarkup>(TypeMarkup);
