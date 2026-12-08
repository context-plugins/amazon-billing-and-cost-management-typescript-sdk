import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBillingPreferences = {
  AwsBillingGetBillingPreferences: "AWSBilling.GetBillingPreferences",
} as const;
export type XAmzTargetGetBillingPreferences =
  | (typeof XAmzTargetGetBillingPreferences)[keyof typeof XAmzTargetGetBillingPreferences]
  | (string & {});

export const xAmzTargetGetBillingPreferencesSchema: EnumSchema<XAmzTargetGetBillingPreferences> =
  s.enumOf<XAmzTargetGetBillingPreferences>(XAmzTargetGetBillingPreferences);
