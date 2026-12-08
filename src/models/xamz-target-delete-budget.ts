import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBudget = {
  AwsBudgetServiceGatewayDeleteBudget: "AWSBudgetServiceGateway.DeleteBudget",
} as const;
export type XAmzTargetDeleteBudget =
  | (typeof XAmzTargetDeleteBudget)[keyof typeof XAmzTargetDeleteBudget]
  | (string & {});

export const xAmzTargetDeleteBudgetSchema: EnumSchema<XAmzTargetDeleteBudget> =
  s.enumOf<XAmzTargetDeleteBudget>(XAmzTargetDeleteBudget);
