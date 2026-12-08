import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudget = {
  AwsBudgetServiceGatewayDescribeBudget: "AWSBudgetServiceGateway.DescribeBudget",
} as const;
export type XAmzTargetDescribeBudget =
  | (typeof XAmzTargetDescribeBudget)[keyof typeof XAmzTargetDescribeBudget]
  | (string & {});

export const xAmzTargetDescribeBudgetSchema: EnumSchema<XAmzTargetDescribeBudget> =
  s.enumOf<XAmzTargetDescribeBudget>(XAmzTargetDescribeBudget);
