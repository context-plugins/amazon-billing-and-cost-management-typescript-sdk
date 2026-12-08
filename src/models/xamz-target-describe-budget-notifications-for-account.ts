import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBudgetNotificationsForAccount = {
  AwsBudgetServiceGatewayDescribeBudgetNotificationsForAccount:
    "AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount",
} as const;
export type XAmzTargetDescribeBudgetNotificationsForAccount =
  | (typeof XAmzTargetDescribeBudgetNotificationsForAccount)[keyof typeof XAmzTargetDescribeBudgetNotificationsForAccount]
  | (string & {});

export const xAmzTargetDescribeBudgetNotificationsForAccountSchema: EnumSchema<XAmzTargetDescribeBudgetNotificationsForAccount> =
  s.enumOf<XAmzTargetDescribeBudgetNotificationsForAccount>(XAmzTargetDescribeBudgetNotificationsForAccount);
