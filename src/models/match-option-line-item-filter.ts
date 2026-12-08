import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The match criteria of the line item filter. This parameter specifies whether not to include the
 * resource value from the billing group total cost.
 */
export const MatchOptionLineItemFilter = {
  NotEqual: "NOT_EQUAL",
  Equal: "EQUAL",
} as const;
export type MatchOptionLineItemFilter =
  | (typeof MatchOptionLineItemFilter)[keyof typeof MatchOptionLineItemFilter]
  | (string & {});

export const matchOptionLineItemFilterSchema: EnumSchema<MatchOptionLineItemFilter> =
  s.enumOf<MatchOptionLineItemFilter>(MatchOptionLineItemFilter);
