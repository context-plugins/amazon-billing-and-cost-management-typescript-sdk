import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBusinessSupportSubscriptionHistory = {
  AwsBillingListBusinessSupportSubscriptionHistory: "AWSBilling.ListBusinessSupportSubscriptionHistory",
} as const;
export type XAmzTargetListBusinessSupportSubscriptionHistory =
  | (typeof XAmzTargetListBusinessSupportSubscriptionHistory)[keyof typeof XAmzTargetListBusinessSupportSubscriptionHistory]
  | (string & {});

export const xAmzTargetListBusinessSupportSubscriptionHistorySchema: EnumSchema<XAmzTargetListBusinessSupportSubscriptionHistory> =
  s.enumOf<XAmzTargetListBusinessSupportSubscriptionHistory>(
    XAmzTargetListBusinessSupportSubscriptionHistory,
  );
