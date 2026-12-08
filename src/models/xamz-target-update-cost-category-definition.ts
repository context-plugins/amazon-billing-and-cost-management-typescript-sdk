import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCostCategoryDefinition = {
  AwsInsightsIndexServiceUpdateCostCategoryDefinition: "AWSInsightsIndexService.UpdateCostCategoryDefinition",
} as const;
export type XAmzTargetUpdateCostCategoryDefinition =
  | (typeof XAmzTargetUpdateCostCategoryDefinition)[keyof typeof XAmzTargetUpdateCostCategoryDefinition]
  | (string & {});

export const xAmzTargetUpdateCostCategoryDefinitionSchema: EnumSchema<XAmzTargetUpdateCostCategoryDefinition> =
  s.enumOf<XAmzTargetUpdateCostCategoryDefinition>(XAmzTargetUpdateCostCategoryDefinition);
