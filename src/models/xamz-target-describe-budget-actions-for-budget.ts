import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetActionsForBudget = {
  AwsBudgetServiceGatewayDescribeBudgetActionsForBudget:
    "AWSBudgetServiceGateway.DescribeBudgetActionsForBudget",
} as const;
export type XAmzTargetDescribeBudgetActionsForBudget =
  | (typeof XAmzTargetDescribeBudgetActionsForBudget)[keyof typeof XAmzTargetDescribeBudgetActionsForBudget]
  | (string & {});

export const xAmzTargetDescribeBudgetActionsForBudgetSchema: EnumSchema<XAmzTargetDescribeBudgetActionsForBudget> =
  s.enumOf<XAmzTargetDescribeBudgetActionsForBudget>(XAmzTargetDescribeBudgetActionsForBudget);
