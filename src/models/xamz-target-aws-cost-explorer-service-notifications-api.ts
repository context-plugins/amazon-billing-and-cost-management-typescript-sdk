import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceNotificationsApi = {
  AwsBudgetServiceGatewayCreateNotification: "AWSBudgetServiceGateway.CreateNotification",
} as const;
export type XAmzTargetAwsCostExplorerServiceNotificationsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceNotificationsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceNotificationsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceNotificationsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceNotificationsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceNotificationsApi>(
    XAmzTargetAwsCostExplorerServiceNotificationsApi,
  );
