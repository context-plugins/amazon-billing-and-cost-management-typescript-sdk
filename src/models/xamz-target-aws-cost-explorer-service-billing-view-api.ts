import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBillingViewApi = {
  AwsBillingCreateBillingView: "AWSBilling.CreateBillingView",
} as const;
export type XAmzTargetAwsCostExplorerServiceBillingViewApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBillingViewApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBillingViewApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBillingViewApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBillingViewApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBillingViewApi>(XAmzTargetAwsCostExplorerServiceBillingViewApi);
