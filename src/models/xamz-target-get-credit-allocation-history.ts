import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCreditAllocationHistory = {
  AwsBillingGetCreditAllocationHistory: "AWSBilling.GetCreditAllocationHistory",
} as const;
export type XAmzTargetGetCreditAllocationHistory =
  | (typeof XAmzTargetGetCreditAllocationHistory)[keyof typeof XAmzTargetGetCreditAllocationHistory]
  | (string & {});

export const xAmzTargetGetCreditAllocationHistorySchema: EnumSchema<XAmzTargetGetCreditAllocationHistory> =
  s.enumOf<XAmzTargetGetCreditAllocationHistory>(XAmzTargetGetCreditAllocationHistory);
