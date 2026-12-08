import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Customer type for your TRN in Israel. The value can be Business or Individual. Use Businessfor
 * entities such as not-for-profit and financial institutions.
 */
export const CustomerType = {
  Business: "Business",
  Individual: "Individual",
} as const;
export type CustomerType = (typeof CustomerType)[keyof typeof CustomerType] | (string & {});

export const customerTypeSchema: EnumSchema<CustomerType> = s.enumOf<CustomerType>(CustomerType);
