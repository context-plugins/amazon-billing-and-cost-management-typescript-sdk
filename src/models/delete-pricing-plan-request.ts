import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePricingPlanRequest = {
  /** The Amazon Resource Name (ARN) of the pricing plan that you're deleting. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePricingPlanRequestSchema: Schema<DeletePricingPlanRequest> =
  s.object<DeletePricingPlanRequest>(
    {
      arn: s.string(),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
