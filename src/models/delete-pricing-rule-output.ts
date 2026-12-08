import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePricingRuleOutput = {
  /** The Amazon Resource Name (ARN) of the deleted pricing rule. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePricingRuleOutputSchema: Schema<DeletePricingRuleOutput> =
  s.object<DeletePricingRuleOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
