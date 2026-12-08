import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingCostCategoryValuesSchema,
  type BillingCostCategoryValues,
} from "./billing-cost-category-values.js";
import { billingDimensionValuesSchema, type BillingDimensionValues } from "./billing-dimension-values.js";
import { billingTagValuesSchema, type BillingTagValues } from "./billing-tag-values.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type BillingExpression = {
  dimensions?: BillingDimensionValues;
  tags?: BillingTagValues;
  costCategories?: BillingCostCategoryValues;
  timeRange?: TimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingExpressionSchema: Schema<BillingExpression> = s.object<BillingExpression>(
  {
    dimensions: s.optional(s.lazy(() => billingDimensionValuesSchema)),
    tags: s.optional(s.lazy(() => billingTagValuesSchema)),
    costCategories: s.optional(s.lazy(() => billingCostCategoryValuesSchema)),
    timeRange: s.optional(s.lazy(() => timeRangeSchema)),
  },
  { additionalProperties: s.json() },
);
