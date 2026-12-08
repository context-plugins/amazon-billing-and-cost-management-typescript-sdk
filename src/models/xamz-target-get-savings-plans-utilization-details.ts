import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSavingsPlansUtilizationDetails = {
  AwsInsightsIndexServiceGetSavingsPlansUtilizationDetails:
    "AWSInsightsIndexService.GetSavingsPlansUtilizationDetails",
} as const;
export type XAmzTargetGetSavingsPlansUtilizationDetails =
  | (typeof XAmzTargetGetSavingsPlansUtilizationDetails)[keyof typeof XAmzTargetGetSavingsPlansUtilizationDetails]
  | (string & {});

export const xAmzTargetGetSavingsPlansUtilizationDetailsSchema: EnumSchema<XAmzTargetGetSavingsPlansUtilizationDetails> =
  s.enumOf<XAmzTargetGetSavingsPlansUtilizationDetails>(XAmzTargetGetSavingsPlansUtilizationDetails);
