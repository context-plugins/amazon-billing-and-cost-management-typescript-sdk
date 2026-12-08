import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCostCategoryDefinitions = {
  AwsInsightsIndexServiceListCostCategoryDefinitions: "AWSInsightsIndexService.ListCostCategoryDefinitions",
} as const;
export type XAmzTargetListCostCategoryDefinitions =
  | (typeof XAmzTargetListCostCategoryDefinitions)[keyof typeof XAmzTargetListCostCategoryDefinitions]
  | (string & {});

export const xAmzTargetListCostCategoryDefinitionsSchema: EnumSchema<XAmzTargetListCostCategoryDefinitions> =
  s.enumOf<XAmzTargetListCostCategoryDefinitions>(XAmzTargetListCostCategoryDefinitions);
