import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCostCategoryDefinition = {
  AwsInsightsIndexServiceCreateCostCategoryDefinition: "AWSInsightsIndexService.CreateCostCategoryDefinition",
} as const;
export type XAmzTargetCreateCostCategoryDefinition =
  | (typeof XAmzTargetCreateCostCategoryDefinition)[keyof typeof XAmzTargetCreateCostCategoryDefinition]
  | (string & {});

export const xAmzTargetCreateCostCategoryDefinitionSchema: EnumSchema<XAmzTargetCreateCostCategoryDefinition> =
  s.enumOf<XAmzTargetCreateCostCategoryDefinition>(XAmzTargetCreateCostCategoryDefinition);
