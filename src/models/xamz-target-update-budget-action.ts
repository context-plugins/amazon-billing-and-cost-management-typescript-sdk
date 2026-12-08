import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBudgetAction = {
  AwsBudgetServiceGatewayUpdateBudgetAction: "AWSBudgetServiceGateway.UpdateBudgetAction",
} as const;
export type XAmzTargetUpdateBudgetAction =
  | (typeof XAmzTargetUpdateBudgetAction)[keyof typeof XAmzTargetUpdateBudgetAction]
  | (string & {});

export const xAmzTargetUpdateBudgetActionSchema: EnumSchema<XAmzTargetUpdateBudgetAction> =
  s.enumOf<XAmzTargetUpdateBudgetAction>(XAmzTargetUpdateBudgetAction);
