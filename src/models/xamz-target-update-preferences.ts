import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePreferences = {
  CostOptimizationHubServiceUpdatePreferences: "CostOptimizationHubService.UpdatePreferences",
} as const;
export type XAmzTargetUpdatePreferences =
  | (typeof XAmzTargetUpdatePreferences)[keyof typeof XAmzTargetUpdatePreferences]
  | (string & {});

export const xAmzTargetUpdatePreferencesSchema: EnumSchema<XAmzTargetUpdatePreferences> =
  s.enumOf<XAmzTargetUpdatePreferences>(XAmzTargetUpdatePreferences);
