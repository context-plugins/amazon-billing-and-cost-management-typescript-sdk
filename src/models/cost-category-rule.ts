import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCategoryInheritedValueDimensionSchema,
  type CostCategoryInheritedValueDimension,
} from "./cost-category-inherited-value-dimension.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  typeAwsCostExplorerServiceCostCategoriesApiSchema,
  type TypeAwsCostExplorerServiceCostCategoriesApi,
} from "./type-aws-cost-explorer-service-cost-categories-api.js";

export type CostCategoryRule = {
  value?: string;
  rule?: Expression;
  inheritedValue?: CostCategoryInheritedValueDimension;
  /**
   * You can define the CostCategoryRule rule type as either REGULAR or INHERITED_VALUE. The
   * INHERITED_VALUE rule type adds the flexibility to define a rule that dynamically inherits the
   * cost category value. This value is from the dimension value that's defined by
   * CostCategoryInheritedValueDimension. For example, suppose that you want to costs to be
   * dynamically grouped based on the value of a specific tag key. First, choose an inherited value
   * rule type, and then choose the tag dimension and specify the tag key to use.
   */
  type?: TypeAwsCostExplorerServiceCostCategoriesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryRuleSchema: Schema<CostCategoryRule> = s.object<CostCategoryRule>(
  {
    value: s.optional(s.string()),
    rule: s.optional(s.lazy(() => expressionSchema)),
    inheritedValue: s.optional(s.lazy(() => costCategoryInheritedValueDimensionSchema)),
    type: s.optional(s.lazy(() => typeAwsCostExplorerServiceCostCategoriesApiSchema)),
    _keysMap: {
      value: "Value",
      rule: "Rule",
      inheritedValue: "InheritedValue",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
