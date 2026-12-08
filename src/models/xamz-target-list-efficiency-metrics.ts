import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEfficiencyMetrics = {
  CostOptimizationHubServiceListEfficiencyMetrics: "CostOptimizationHubService.ListEfficiencyMetrics",
} as const;
export type XAmzTargetListEfficiencyMetrics =
  | (typeof XAmzTargetListEfficiencyMetrics)[keyof typeof XAmzTargetListEfficiencyMetrics]
  | (string & {});

export const xAmzTargetListEfficiencyMetricsSchema: EnumSchema<XAmzTargetListEfficiencyMetrics> =
  s.enumOf<XAmzTargetListEfficiencyMetrics>(XAmzTargetListEfficiencyMetrics);
