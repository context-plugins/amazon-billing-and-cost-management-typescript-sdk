import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociatePricingRulesOutput = {
  /**
   * The Amazon Resource Name (ARN) of the pricing plan that the pricing rules successfully
   * disassociated from.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociatePricingRulesOutputSchema: Schema<DisassociatePricingRulesOutput> =
  s.object<DisassociatePricingRulesOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
