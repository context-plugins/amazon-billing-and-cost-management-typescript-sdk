import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBudgetsApi = {
  AwsBudgetServiceGatewayCreateBudget: "AWSBudgetServiceGateway.CreateBudget",
} as const;
export type XAmzTargetAwsCostExplorerServiceBudgetsApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBudgetsApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBudgetsApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBudgetsApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBudgetsApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBudgetsApi>(XAmzTargetAwsCostExplorerServiceBudgetsApi);
