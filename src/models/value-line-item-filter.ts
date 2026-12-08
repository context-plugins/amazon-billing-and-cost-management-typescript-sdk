import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ValueLineItemFilter = {
  SavingsPlanNegation: "SAVINGS_PLAN_NEGATION",
} as const;
export type ValueLineItemFilter =
  | (typeof ValueLineItemFilter)[keyof typeof ValueLineItemFilter]
  | (string & {});

export const valueLineItemFilterSchema: EnumSchema<ValueLineItemFilter> =
  s.enumOf<ValueLineItemFilter>(ValueLineItemFilter);
