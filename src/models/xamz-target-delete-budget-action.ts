import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBudgetAction = {
  AwsBudgetServiceGatewayDeleteBudgetAction: "AWSBudgetServiceGateway.DeleteBudgetAction",
} as const;
export type XAmzTargetDeleteBudgetAction =
  | (typeof XAmzTargetDeleteBudgetAction)[keyof typeof XAmzTargetDeleteBudgetAction]
  | (string & {});

export const xAmzTargetDeleteBudgetActionSchema: EnumSchema<XAmzTargetDeleteBudgetAction> =
  s.enumOf<XAmzTargetDeleteBudgetAction>(XAmzTargetDeleteBudgetAction);
