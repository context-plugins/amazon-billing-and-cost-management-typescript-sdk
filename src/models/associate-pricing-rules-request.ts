import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociatePricingRulesRequest = {
  /** The PricingPlanArn that the PricingRuleArns are associated with. */
  arn: string;
  /** The PricingRuleArns that are associated with the Pricing Plan. */
  pricingRuleArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatePricingRulesRequestSchema: Schema<AssociatePricingRulesRequest> =
  s.object<AssociatePricingRulesRequest>(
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
