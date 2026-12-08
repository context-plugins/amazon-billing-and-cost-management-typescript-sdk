import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDiscountSchema, type TypeDiscount } from "./type-discount.js";
import { updateTieringInputSchema, type UpdateTieringInput } from "./update-tiering-input.js";

export type UpdatePricingRuleRequest = {
  /** The Amazon Resource Name (ARN) of the pricing rule to update. */
  arn: string;
  /** The new name of the pricing rule. The name must be unique to each pricing rule. */
  name?: string;
  /** The new description for the pricing rule. */
  description?: string;
  /** The new pricing rule type. */
  type?: TypeDiscount;
  /**
   * The new modifier to show pricing plan rates as a percentage. Your entry will be rounded to the
   * nearest 2 decimal places.
   */
  modifierPercentage?: number;
  tiering?: UpdateTieringInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePricingRuleRequestSchema: Schema<UpdatePricingRuleRequest> =
  s.object<UpdatePricingRuleRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeDiscountSchema)),
      modifierPercentage: s.optional(s.float64()),
      tiering: s.optional(s.lazy(() => updateTieringInputSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
        type: "Type",
        modifierPercentage: "ModifierPercentage",
        tiering: "Tiering",
      },
    },
    { additionalProperties: s.json() },
  );
