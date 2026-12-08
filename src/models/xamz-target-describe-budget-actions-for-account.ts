import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetActionsForAccount = {
  AwsBudgetServiceGatewayDescribeBudgetActionsForAccount:
    "AWSBudgetServiceGateway.DescribeBudgetActionsForAccount",
} as const;
export type XAmzTargetDescribeBudgetActionsForAccount =
  | (typeof XAmzTargetDescribeBudgetActionsForAccount)[keyof typeof XAmzTargetDescribeBudgetActionsForAccount]
  | (string & {});

export const xAmzTargetDescribeBudgetActionsForAccountSchema: EnumSchema<XAmzTargetDescribeBudgetActionsForAccount> =
  s.enumOf<XAmzTargetDescribeBudgetActionsForAccount>(XAmzTargetDescribeBudgetActionsForAccount);
