import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  budgetsCostCategoryValuesSchema,
  type BudgetsCostCategoryValues,
} from "./budgets-cost-category-values.js";
import {
  budgetsProductAttributeValuesSchema,
  type BudgetsProductAttributeValues,
} from "./budgets-product-attribute-values.js";
import { budgetsTagValuesSchema, type BudgetsTagValues } from "./budgets-tag-values.js";
import {
  expressionDimensionValuesSchema,
  type ExpressionDimensionValues,
} from "./expression-dimension-values.js";

export type BudgetsExpression = {
  /** Return results that match either Dimension object. */
  or?: BudgetsExpression[];
  /** Return results that match both Dimension objects. */
  and?: BudgetsExpression[];
  not?: BudgetsExpression;
  dimensions?: ExpressionDimensionValues;
  tags?: BudgetsTagValues;
  costCategories?: BudgetsCostCategoryValues;
  productAttributes?: BudgetsProductAttributeValues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsExpressionSchema: Schema<BudgetsExpression> = s.object<BudgetsExpression>(
  {
    or: s.optional(s.array(s.lazy(() => budgetsExpressionSchema))),
    and: s.optional(s.array(s.lazy(() => budgetsExpressionSchema))),
    not: s.optional(s.lazy(() => budgetsExpressionSchema)),
    dimensions: s.optional(s.lazy(() => expressionDimensionValuesSchema)),
    tags: s.optional(s.lazy(() => budgetsTagValuesSchema)),
    costCategories: s.optional(s.lazy(() => budgetsCostCategoryValuesSchema)),
    productAttributes: s.optional(s.lazy(() => budgetsProductAttributeValuesSchema)),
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
