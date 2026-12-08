import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the custom line item that indicates whether the charge is a fee or credit. */
export const TypeCredit = {
  Credit: "CREDIT",
  Fee: "FEE",
} as const;
export type TypeCredit = (typeof TypeCredit)[keyof typeof TypeCredit] | (string & {});

export const typeCreditSchema: EnumSchema<TypeCredit> = s.enumOf<TypeCredit>(TypeCredit);
