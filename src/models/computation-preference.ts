import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputationPreference = {
  /**
   * The Amazon Resource Name (ARN) of the pricing plan that's used to compute the Amazon Web
   * Services charges for a billing group.
   */
  pricingPlanArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationPreferenceSchema: Schema<ComputationPreference> = s.object<ComputationPreference>(
  {
    pricingPlanArn: s.string(),
    _keysMap: {
      pricingPlanArn: "PricingPlanArn",
    },
  },
  { additionalProperties: s.json() },
);
