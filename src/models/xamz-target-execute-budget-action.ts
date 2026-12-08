import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExecuteBudgetAction = {
  AwsBudgetServiceGatewayExecuteBudgetAction: "AWSBudgetServiceGateway.ExecuteBudgetAction",
} as const;
export type XAmzTargetExecuteBudgetAction =
  | (typeof XAmzTargetExecuteBudgetAction)[keyof typeof XAmzTargetExecuteBudgetAction]
  | (string & {});

export const xAmzTargetExecuteBudgetActionSchema: EnumSchema<XAmzTargetExecuteBudgetAction> =
  s.enumOf<XAmzTargetExecuteBudgetAction>(XAmzTargetExecuteBudgetAction);
