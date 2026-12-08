import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDashboardsCostCategoryValuesSchema,
  type BcmDashboardsCostCategoryValues,
} from "./bcm-dashboards-cost-category-values.js";
import {
  bcmDashboardsDimensionValuesSchema,
  type BcmDashboardsDimensionValues,
} from "./bcm-dashboards-dimension-values.js";
import { bcmDashboardsTagValuesSchema, type BcmDashboardsTagValues } from "./bcm-dashboards-tag-values.js";

export type BcmDashboardsExpression = {
  /** A list of expressions to combine with OR logic. */
  or?: BcmDashboardsExpression[];
  /** A list of expressions to combine with AND logic. */
  and?: BcmDashboardsExpression[];
  not?: BcmDashboardsExpression;
  dimensions?: BcmDashboardsDimensionValues;
  tags?: BcmDashboardsTagValues;
  costCategories?: BcmDashboardsCostCategoryValues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsExpressionSchema: Schema<BcmDashboardsExpression> =
  s.object<BcmDashboardsExpression>(
    {
      or: s.optional(s.array(s.lazy(() => bcmDashboardsExpressionSchema))),
      and: s.optional(s.array(s.lazy(() => bcmDashboardsExpressionSchema))),
      not: s.optional(s.lazy(() => bcmDashboardsExpressionSchema)),
      dimensions: s.optional(s.lazy(() => bcmDashboardsDimensionValuesSchema)),
      tags: s.optional(s.lazy(() => bcmDashboardsTagValuesSchema)),
      costCategories: s.optional(s.lazy(() => bcmDashboardsCostCategoryValuesSchema)),
    },
    { additionalProperties: s.json() },
  );
