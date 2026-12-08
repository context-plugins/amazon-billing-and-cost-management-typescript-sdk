import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCostCategoryResourceAssociations = {
  AwsInsightsIndexServiceListCostCategoryResourceAssociations:
    "AWSInsightsIndexService.ListCostCategoryResourceAssociations",
} as const;
export type XAmzTargetListCostCategoryResourceAssociations =
  | (typeof XAmzTargetListCostCategoryResourceAssociations)[keyof typeof XAmzTargetListCostCategoryResourceAssociations]
  | (string & {});

export const xAmzTargetListCostCategoryResourceAssociationsSchema: EnumSchema<XAmzTargetListCostCategoryResourceAssociations> =
  s.enumOf<XAmzTargetListCostCategoryResourceAssociations>(XAmzTargetListCostCategoryResourceAssociations);
