import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetPerformanceHistory = {
  AwsBudgetServiceGatewayDescribeBudgetPerformanceHistory:
    "AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory",
} as const;
export type XAmzTargetDescribeBudgetPerformanceHistory =
  | (typeof XAmzTargetDescribeBudgetPerformanceHistory)[keyof typeof XAmzTargetDescribeBudgetPerformanceHistory]
  | (string & {});

export const xAmzTargetDescribeBudgetPerformanceHistorySchema: EnumSchema<XAmzTargetDescribeBudgetPerformanceHistory> =
  s.enumOf<XAmzTargetDescribeBudgetPerformanceHistory>(XAmzTargetDescribeBudgetPerformanceHistory);
