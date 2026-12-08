import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetActionHistories = {
  AwsBudgetServiceGatewayDescribeBudgetActionHistories:
    "AWSBudgetServiceGateway.DescribeBudgetActionHistories",
} as const;
export type XAmzTargetDescribeBudgetActionHistories =
  | (typeof XAmzTargetDescribeBudgetActionHistories)[keyof typeof XAmzTargetDescribeBudgetActionHistories]
  | (string & {});

export const xAmzTargetDescribeBudgetActionHistoriesSchema: EnumSchema<XAmzTargetDescribeBudgetActionHistories> =
  s.enumOf<XAmzTargetDescribeBudgetActionHistories>(XAmzTargetDescribeBudgetActionHistories);
