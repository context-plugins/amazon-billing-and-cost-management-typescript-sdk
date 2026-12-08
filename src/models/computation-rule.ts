import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The computation rule that determines how the custom line item charges are computed and reflected
 * in the bill.
 */
export const ComputationRule = {
  Itemized: "ITEMIZED",
  Consolidated: "CONSOLIDATED",
} as const;
export type ComputationRule = (typeof ComputationRule)[keyof typeof ComputationRule] | (string & {});

export const computationRuleSchema: EnumSchema<ComputationRule> = s.enumOf<ComputationRule>(ComputationRule);
