import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePricingPlanRequest = {
  /** The name of the pricing plan. The names must be unique to each pricing plan. */
  name: string;
  /** The description of the pricing plan. */
  description?: string;
  /** A list of Amazon Resource Names (ARNs) that define the pricing plan parameters. */
  pricingRuleArns?: string[];
  /** A map that contains tag keys and tag values that are attached to a pricing plan. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPricingPlanRequestSchema: Schema<CreatePricingPlanRequest> =
  s.object<CreatePricingPlanRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      pricingRuleArns: s.optional(s.array(s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        pricingRuleArns: "PricingRuleArns",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
