import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceSubscriberApi = {
  AwsBudgetServiceGatewayCreateSubscriber: "AWSBudgetServiceGateway.CreateSubscriber",
} as const;
export type XAmzTargetAwsCostExplorerServiceSubscriberApi =
  | (typeof XAmzTargetAwsCostExplorerServiceSubscriberApi)[keyof typeof XAmzTargetAwsCostExplorerServiceSubscriberApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceSubscriberApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceSubscriberApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceSubscriberApi>(XAmzTargetAwsCostExplorerServiceSubscriberApi);
