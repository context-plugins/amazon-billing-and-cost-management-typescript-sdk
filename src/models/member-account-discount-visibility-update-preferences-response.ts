import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Shows the status of the "member account discount visibility" preference. */
export const MemberAccountDiscountVisibilityUpdatePreferencesResponse = {
  All: "All",
  None: "None",
} as const;
export type MemberAccountDiscountVisibilityUpdatePreferencesResponse =
  | (typeof MemberAccountDiscountVisibilityUpdatePreferencesResponse)[keyof typeof MemberAccountDiscountVisibilityUpdatePreferencesResponse]
  | (string & {});

export const memberAccountDiscountVisibilityUpdatePreferencesResponseSchema: EnumSchema<MemberAccountDiscountVisibilityUpdatePreferencesResponse> =
  s.enumOf<MemberAccountDiscountVisibilityUpdatePreferencesResponse>(
    MemberAccountDiscountVisibilityUpdatePreferencesResponse,
  );
