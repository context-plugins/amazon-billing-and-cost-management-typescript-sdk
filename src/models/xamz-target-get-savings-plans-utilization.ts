import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSavingsPlansUtilization = {
  AwsInsightsIndexServiceGetSavingsPlansUtilization: "AWSInsightsIndexService.GetSavingsPlansUtilization",
} as const;
export type XAmzTargetGetSavingsPlansUtilization =
  | (typeof XAmzTargetGetSavingsPlansUtilization)[keyof typeof XAmzTargetGetSavingsPlansUtilization]
  | (string & {});

export const xAmzTargetGetSavingsPlansUtilizationSchema: EnumSchema<XAmzTargetGetSavingsPlansUtilization> =
  s.enumOf<XAmzTargetGetSavingsPlansUtilization>(XAmzTargetGetSavingsPlansUtilization);
