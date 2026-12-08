import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCostCategoryDefinitionResponse = {
  /** The unique identifier for your newly created cost category. */
  costCategoryArn?: string;
  /**
   * The cost category's effective start date. It can only be a billing start date (first day of the
   * month).
   */
  effectiveStart?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCostCategoryDefinitionResponseSchema: Schema<CreateCostCategoryDefinitionResponse> =
  s.object<CreateCostCategoryDefinitionResponse>(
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
