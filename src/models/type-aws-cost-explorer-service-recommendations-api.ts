import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of EC2 Auto Scaling group, showing whether it consists of a single instance type or
 * mixed instance types.
 */
export const TypeAwsCostExplorerServiceRecommendationsApi = {
  SingleInstanceType: "SingleInstanceType",
  MixedInstanceTypes: "MixedInstanceTypes",
} as const;
export type TypeAwsCostExplorerServiceRecommendationsApi =
  | (typeof TypeAwsCostExplorerServiceRecommendationsApi)[keyof typeof TypeAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const typeAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<TypeAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<TypeAwsCostExplorerServiceRecommendationsApi>(TypeAwsCostExplorerServiceRecommendationsApi);
