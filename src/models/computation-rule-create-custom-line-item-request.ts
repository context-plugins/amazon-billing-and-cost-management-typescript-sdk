import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how the custom line item charges are computed. */
export const ComputationRuleCreateCustomLineItemRequest = {
  Itemized: "ITEMIZED",
  Consolidated: "CONSOLIDATED",
} as const;
export type ComputationRuleCreateCustomLineItemRequest =
  | (typeof ComputationRuleCreateCustomLineItemRequest)[keyof typeof ComputationRuleCreateCustomLineItemRequest]
  | (string & {});

export const computationRuleCreateCustomLineItemRequestSchema: EnumSchema<ComputationRuleCreateCustomLineItemRequest> =
  s.enumOf<ComputationRuleCreateCustomLineItemRequest>(ComputationRuleCreateCustomLineItemRequest);
