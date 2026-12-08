import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBudgetActionsApi = {
  AwsBudgetServiceGatewayCreateBudgetAction: "AWSBudgetServiceGateway.CreateBudgetAction",
} as const;
export type XAmzTargetAwsCostExplorerServiceBudgetActionsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBudgetActionsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBudgetActionsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBudgetActionsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBudgetActionsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBudgetActionsApi>(
    XAmzTargetAwsCostExplorerServiceBudgetActionsApi,
  );
