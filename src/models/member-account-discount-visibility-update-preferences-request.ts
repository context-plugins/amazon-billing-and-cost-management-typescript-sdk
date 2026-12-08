import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the "member account discount visibility" preference. */
export const MemberAccountDiscountVisibilityUpdatePreferencesRequest = {
  All: "All",
  None: "None",
} as const;
export type MemberAccountDiscountVisibilityUpdatePreferencesRequest =
  | (typeof MemberAccountDiscountVisibilityUpdatePreferencesRequest)[keyof typeof MemberAccountDiscountVisibilityUpdatePreferencesRequest]
  | (string & {});

export const memberAccountDiscountVisibilityUpdatePreferencesRequestSchema: EnumSchema<MemberAccountDiscountVisibilityUpdatePreferencesRequest> =
  s.enumOf<MemberAccountDiscountVisibilityUpdatePreferencesRequest>(
    MemberAccountDiscountVisibilityUpdatePreferencesRequest,
  );
