import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetAction = {
  AwsBudgetServiceGatewayDescribeBudgetAction: "AWSBudgetServiceGateway.DescribeBudgetAction",
} as const;
export type XAmzTargetDescribeBudgetAction =
  | (typeof XAmzTargetDescribeBudgetAction)[keyof typeof XAmzTargetDescribeBudgetAction]
  | (string & {});

export const xAmzTargetDescribeBudgetActionSchema: EnumSchema<XAmzTargetDescribeBudgetAction> =
  s.enumOf<XAmzTargetDescribeBudgetAction>(XAmzTargetDescribeBudgetAction);
