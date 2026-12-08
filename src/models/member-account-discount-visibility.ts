import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Retrieves the status of the "member account discount visibility" preference. */
export const MemberAccountDiscountVisibility = {
  All: "All",
  None: "None",
} as const;
export type MemberAccountDiscountVisibility =
  | (typeof MemberAccountDiscountVisibility)[keyof typeof MemberAccountDiscountVisibility]
  | (string & {});

export const memberAccountDiscountVisibilitySchema: EnumSchema<MemberAccountDiscountVisibility> =
  s.enumOf<MemberAccountDiscountVisibility>(MemberAccountDiscountVisibility);
