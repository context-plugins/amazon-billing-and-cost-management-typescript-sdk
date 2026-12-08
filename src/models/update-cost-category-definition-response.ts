import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCostCategoryDefinitionResponse = {
  /** The unique identifier for your cost category. */
  costCategoryArn?: string;
  /**
   * The cost category's effective start date. It can only be a billing start date (first day of the
   * month).
   */
  effectiveStart?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCostCategoryDefinitionResponseSchema: Schema<UpdateCostCategoryDefinitionResponse> =
  s.object<UpdateCostCategoryDefinitionResponse>(
    {
      costCategoryArn: s.optional(s.string()),
      effectiveStart: s.optional(s.string()),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
        effectiveStart: "EffectiveStart",
      },
    },
    { additionalProperties: s.json() },
  );
