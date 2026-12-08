import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceOperationsApi = {
  AwsInsightsIndexServiceProvideAnomalyFeedback: "AWSInsightsIndexService.ProvideAnomalyFeedback",
} as const;
export type XAmzTargetAwsCostExplorerServiceOperationsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceOperationsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceOperationsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceOperationsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceOperationsApi>(XAmzTargetAwsCostExplorerServiceOperationsApi);
