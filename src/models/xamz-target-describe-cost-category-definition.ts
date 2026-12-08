import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCostCategoryDefinition = {
  AwsInsightsIndexServiceDescribeCostCategoryDefinition:
    "AWSInsightsIndexService.DescribeCostCategoryDefinition",
} as const;
export type XAmzTargetDescribeCostCategoryDefinition =
  | (typeof XAmzTargetDescribeCostCategoryDefinition)[keyof typeof XAmzTargetDescribeCostCategoryDefinition]
  | (string & {});

export const xAmzTargetDescribeCostCategoryDefinitionSchema: EnumSchema<XAmzTargetDescribeCostCategoryDefinition> =
  s.enumOf<XAmzTargetDescribeCostCategoryDefinition>(XAmzTargetDescribeCostCategoryDefinition);
