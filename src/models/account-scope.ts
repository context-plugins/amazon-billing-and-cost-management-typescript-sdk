import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account scope that you want your analysis for. */
export const AccountScope = {
  Payer: "PAYER",
  Linked: "LINKED",
} as const;
export type AccountScope = (typeof AccountScope)[keyof typeof AccountScope] | (string & {});

export const accountScopeSchema: EnumSchema<AccountScope> = s.enumOf<AccountScope>(AccountScope);
