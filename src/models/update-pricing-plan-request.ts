import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePricingPlanRequest = {
  /** The Amazon Resource Name (ARN) of the pricing plan that you're updating. */
  arn: string;
  /** The name of the pricing plan. The name must be unique to each pricing plan. */
  name?: string;
  /** The description of the pricing plan. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePricingPlanRequestSchema: Schema<UpdatePricingPlanRequest> =
  s.object<UpdatePricingPlanRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
