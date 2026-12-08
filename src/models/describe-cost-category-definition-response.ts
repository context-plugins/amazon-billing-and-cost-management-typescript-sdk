import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCategorySchema, type CostCategory } from "./cost-category.js";

export type DescribeCostCategoryDefinitionResponse = {
  costCategory?: CostCategory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCostCategoryDefinitionResponseSchema: Schema<DescribeCostCategoryDefinitionResponse> =
  s.object<DescribeCostCategoryDefinitionResponse>(
    {
      costCategory: s.optional(s.lazy(() => costCategorySchema)),
      _keysMap: {
        costCategory: "CostCategory",
      },
    },
    { additionalProperties: s.json() },
  );
