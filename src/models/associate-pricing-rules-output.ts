import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociatePricingRulesOutput = {
  /** The PricingPlanArn that the PricingRuleArns are associated with. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatePricingRulesOutputSchema: Schema<AssociatePricingRulesOutput> =
  s.object<AssociatePricingRulesOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
