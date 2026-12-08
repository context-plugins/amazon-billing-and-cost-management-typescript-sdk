import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociatePricingRulesRequest = {
  /** The pricing plan Amazon Resource Name (ARN) to disassociate pricing rules from. */
  arn: string;
  /**
   * A list containing the Amazon Resource Name (ARN) of the pricing rules that will be
   * disassociated.
   */
  pricingRuleArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociatePricingRulesRequestSchema: Schema<DisassociatePricingRulesRequest> =
  s.object<DisassociatePricingRulesRequest>(
    {
      arn: s.string(),
      pricingRuleArns: s.array(s.string()),
      _keysMap: {
        arn: "Arn",
        pricingRuleArns: "PricingRuleArns",
      },
    },
    { additionalProperties: s.json() },
  );
