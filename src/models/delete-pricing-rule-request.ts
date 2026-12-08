import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePricingRuleRequest = {
  /** The Amazon Resource Name (ARN) of the pricing rule that you are deleting. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePricingRuleRequestSchema: Schema<DeletePricingRuleRequest> =
  s.object<DeletePricingRuleRequest>(
    {
      arn: s.string(),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
