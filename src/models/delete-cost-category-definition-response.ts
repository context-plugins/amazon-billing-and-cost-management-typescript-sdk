import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCostCategoryDefinitionResponse = {
  /** The unique identifier for your cost category. */
  costCategoryArn?: string;
  /**
   * The effective end date of the cost category as a result of deleting it. No costs after this
   * date is categorized by the deleted cost category.
   */
  effectiveEnd?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCostCategoryDefinitionResponseSchema: Schema<DeleteCostCategoryDefinitionResponse> =
  s.object<DeleteCostCategoryDefinitionResponse>(
    {
      costCategoryArn: s.optional(s.string()),
      effectiveEnd: s.optional(s.string()),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
        effectiveEnd: "EffectiveEnd",
      },
    },
    { additionalProperties: s.json() },
  );
