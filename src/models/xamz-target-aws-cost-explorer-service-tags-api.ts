import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceTagsApi = {
  AwsInsightsIndexServiceGetTags: "AWSInsightsIndexService.GetTags",
} as const;
export type XAmzTargetAwsCostExplorerServiceTagsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceTagsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceTagsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceTagsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceTagsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceTagsApi>(XAmzTargetAwsCostExplorerServiceTagsApi);
