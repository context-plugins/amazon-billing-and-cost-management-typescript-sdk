import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgets = {
  AwsBudgetServiceGatewayDescribeBudgets: "AWSBudgetServiceGateway.DescribeBudgets",
} as const;
export type XAmzTargetDescribeBudgets =
  | (typeof XAmzTargetDescribeBudgets)[keyof typeof XAmzTargetDescribeBudgets]
  | (string & {});

export const xAmzTargetDescribeBudgetsSchema: EnumSchema<XAmzTargetDescribeBudgets> =
  s.enumOf<XAmzTargetDescribeBudgets>(XAmzTargetDescribeBudgets);
