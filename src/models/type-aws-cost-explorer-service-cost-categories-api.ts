import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can define the CostCategoryRule rule type as either REGULAR or INHERITED_VALUE. The
 * INHERITED_VALUE rule type adds the flexibility to define a rule that dynamically inherits the
 * cost category value. This value is from the dimension value that's defined by
 * CostCategoryInheritedValueDimension. For example, suppose that you want to costs to be
 * dynamically grouped based on the value of a specific tag key. First, choose an inherited value
 * rule type, and then choose the tag dimension and specify the tag key to use.
 */
export const TypeAwsCostExplorerServiceCostCategoriesApi = {
  Regular: "REGULAR",
  InheritedValue: "INHERITED_VALUE",
} as const;
export type TypeAwsCostExplorerServiceCostCategoriesApi =
  | (typeof TypeAwsCostExplorerServiceCostCategoriesApi)[keyof typeof TypeAwsCostExplorerServiceCostCategoriesApi]
  | (string & {});

export const typeAwsCostExplorerServiceCostCategoriesApiSchema: EnumSchema<TypeAwsCostExplorerServiceCostCategoriesApi> =
  s.enumOf<TypeAwsCostExplorerServiceCostCategoriesApi>(TypeAwsCostExplorerServiceCostCategoriesApi);
