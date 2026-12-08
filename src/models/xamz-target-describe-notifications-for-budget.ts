import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeNotificationsForBudget = {
  AwsBudgetServiceGatewayDescribeNotificationsForBudget:
    "AWSBudgetServiceGateway.DescribeNotificationsForBudget",
} as const;
export type XAmzTargetDescribeNotificationsForBudget =
  | (typeof XAmzTargetDescribeNotificationsForBudget)[keyof typeof XAmzTargetDescribeNotificationsForBudget]
  | (string & {});

export const xAmzTargetDescribeNotificationsForBudgetSchema: EnumSchema<XAmzTargetDescribeNotificationsForBudget> =
  s.enumOf<XAmzTargetDescribeNotificationsForBudget>(XAmzTargetDescribeNotificationsForBudget);
