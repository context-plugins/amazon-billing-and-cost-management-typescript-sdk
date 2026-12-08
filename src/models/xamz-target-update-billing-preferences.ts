import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBillingPreferences = {
  AwsBillingUpdateBillingPreferences: "AWSBilling.UpdateBillingPreferences",
} as const;
export type XAmzTargetUpdateBillingPreferences =
  | (typeof XAmzTargetUpdateBillingPreferences)[keyof typeof XAmzTargetUpdateBillingPreferences]
  | (string & {});

export const xAmzTargetUpdateBillingPreferencesSchema: EnumSchema<XAmzTargetUpdateBillingPreferences> =
  s.enumOf<XAmzTargetUpdateBillingPreferences>(XAmzTargetUpdateBillingPreferences);
