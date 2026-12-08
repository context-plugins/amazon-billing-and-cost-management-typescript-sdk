import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The computation rule for a specific version of a custom line item, determining how charges are
 * computed and reflected in the bill.
 */
export const ComputationRuleCustomLineItemVersionListElement = {
  Itemized: "ITEMIZED",
  Consolidated: "CONSOLIDATED",
} as const;
export type ComputationRuleCustomLineItemVersionListElement =
  | (typeof ComputationRuleCustomLineItemVersionListElement)[keyof typeof ComputationRuleCustomLineItemVersionListElement]
  | (string & {});

export const computationRuleCustomLineItemVersionListElementSchema: EnumSchema<ComputationRuleCustomLineItemVersionListElement> =
  s.enumOf<ComputationRuleCustomLineItemVersionListElement>(ComputationRuleCustomLineItemVersionListElement);
