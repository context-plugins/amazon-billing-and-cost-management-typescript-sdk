import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCostCategoryDefinition = {
  AwsInsightsIndexServiceDeleteCostCategoryDefinition: "AWSInsightsIndexService.DeleteCostCategoryDefinition",
} as const;
export type XAmzTargetDeleteCostCategoryDefinition =
  | (typeof XAmzTargetDeleteCostCategoryDefinition)[keyof typeof XAmzTargetDeleteCostCategoryDefinition]
  | (string & {});

export const xAmzTargetDeleteCostCategoryDefinitionSchema: EnumSchema<XAmzTargetDeleteCostCategoryDefinition> =
  s.enumOf<XAmzTargetDeleteCostCategoryDefinition>(XAmzTargetDeleteCostCategoryDefinition);
