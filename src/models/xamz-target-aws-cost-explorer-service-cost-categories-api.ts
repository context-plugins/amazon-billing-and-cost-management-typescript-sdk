import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceCostCategoriesApi = {
  AwsInsightsIndexServiceGetCostCategories: "AWSInsightsIndexService.GetCostCategories",
} as const;
export type XAmzTargetAwsCostExplorerServiceCostCategoriesApi =
  | (typeof XAmzTargetAwsCostExplorerServiceCostCategoriesApi)[keyof typeof XAmzTargetAwsCostExplorerServiceCostCategoriesApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceCostCategoriesApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceCostCategoriesApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceCostCategoriesApi>(
    XAmzTargetAwsCostExplorerServiceCostCategoriesApi,
  );
