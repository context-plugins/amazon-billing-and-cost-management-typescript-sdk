import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPreferences = {
  CostOptimizationHubServiceGetPreferences: "CostOptimizationHubService.GetPreferences",
} as const;
export type XAmzTargetGetPreferences =
  | (typeof XAmzTargetGetPreferences)[keyof typeof XAmzTargetGetPreferences]
  | (string & {});

export const xAmzTargetGetPreferencesSchema: EnumSchema<XAmzTargetGetPreferences> =
  s.enumOf<XAmzTargetGetPreferences>(XAmzTargetGetPreferences);
