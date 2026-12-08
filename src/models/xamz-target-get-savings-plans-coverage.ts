import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSavingsPlansCoverage = {
  AwsInsightsIndexServiceGetSavingsPlansCoverage: "AWSInsightsIndexService.GetSavingsPlansCoverage",
} as const;
export type XAmzTargetGetSavingsPlansCoverage =
  | (typeof XAmzTargetGetSavingsPlansCoverage)[keyof typeof XAmzTargetGetSavingsPlansCoverage]
  | (string & {});

export const xAmzTargetGetSavingsPlansCoverageSchema: EnumSchema<XAmzTargetGetSavingsPlansCoverage> =
  s.enumOf<XAmzTargetGetSavingsPlansCoverage>(XAmzTargetGetSavingsPlansCoverage);
