import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBudget = {
  AwsBudgetServiceGatewayUpdateBudget: "AWSBudgetServiceGateway.UpdateBudget",
} as const;
export type XAmzTargetUpdateBudget =
  | (typeof XAmzTargetUpdateBudget)[keyof typeof XAmzTargetUpdateBudget]
  | (string & {});

export const xAmzTargetUpdateBudgetSchema: EnumSchema<XAmzTargetUpdateBudget> =
  s.enumOf<XAmzTargetUpdateBudget>(XAmzTargetUpdateBudget);
