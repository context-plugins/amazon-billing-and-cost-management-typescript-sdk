import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCategoryValuesSchema, type CostCategoryValues } from "./cost-category-values.js";
import { dimensionValuesSchema, type DimensionValues } from "./dimension-values.js";
import { productAttributeValuesSchema, type ProductAttributeValues } from "./product-attribute-values.js";
import { tagValuesSchema, type TagValues } from "./tag-values.js";

export type Expression = {
  /** Return results that match either Dimension object. */
  or?: Expression[];
  /** Return results that match both Dimension objects. */
  and?: Expression[];
  not?: Expression;
  dimensions?: DimensionValues;
  tags?: TagValues;
  costCategories?: CostCategoryValues;
  productAttributes?: ProductAttributeValues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionSchema: Schema<Expression> = s.object<Expression>(
  {
    or: s.optional(s.array(s.lazy(() => expressionSchema))),
    and: s.optional(s.array(s.lazy(() => expressionSchema))),
    not: s.optional(s.lazy(() => expressionSchema)),
    dimensions: s.optional(s.lazy(() => dimensionValuesSchema)),
    tags: s.optional(s.lazy(() => tagValuesSchema)),
    costCategories: s.optional(s.lazy(() => costCategoryValuesSchema)),
    productAttributes: s.optional(s.lazy(() => productAttributeValuesSchema)),
    _keysMap: {
      or: "Or",
      and: "And",
      not: "Not",
      dimensions: "Dimensions",
      tags: "Tags",
      costCategories: "CostCategories",
      productAttributes: "ProductAttributes",
    },
  },
  { additionalProperties: s.json() },
);
