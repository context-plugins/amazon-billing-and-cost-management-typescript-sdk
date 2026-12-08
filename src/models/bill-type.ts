import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the bill. */
export const BillType = {
  Anniversary: "ANNIVERSARY",
  Purchase: "PURCHASE",
  Refund: "REFUND",
} as const;
export type BillType = (typeof BillType)[keyof typeof BillType] | (string & {});

export const billTypeSchema: EnumSchema<BillType> = s.enumOf<BillType>(BillType);
