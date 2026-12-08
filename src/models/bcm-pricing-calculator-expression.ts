import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionFilterSchema, type ExpressionFilter } from "./expression-filter.js";

export type BcmPricingCalculatorExpression = {
  /** A list of expressions to be combined with AND logic. */
  and?: BcmPricingCalculatorExpression[];
  /** A list of expressions to be combined with OR logic. */
  or?: BcmPricingCalculatorExpression[];
  not?: BcmPricingCalculatorExpression;
  costCategories?: ExpressionFilter;
  dimensions?: ExpressionFilter;
  tags?: ExpressionFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmPricingCalculatorExpressionSchema: Schema<BcmPricingCalculatorExpression> =
  s.object<BcmPricingCalculatorExpression>(
    {
      and: s.optional(s.array(s.lazy(() => bcmPricingCalculatorExpressionSchema))),
      or: s.optional(s.array(s.lazy(() => bcmPricingCalculatorExpressionSchema))),
      not: s.optional(s.lazy(() => bcmPricingCalculatorExpressionSchema)),
      costCategories: s.optional(s.lazy(() => expressionFilterSchema)),
      dimensions: s.optional(s.lazy(() => expressionFilterSchema)),
      tags: s.optional(s.lazy(() => expressionFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
