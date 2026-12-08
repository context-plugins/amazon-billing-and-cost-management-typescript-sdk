import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSubscribersForNotification = {
  AwsBudgetServiceGatewayDescribeSubscribersForNotification:
    "AWSBudgetServiceGateway.DescribeSubscribersForNotification",
} as const;
export type XAmzTargetDescribeSubscribersForNotification =
  | (typeof XAmzTargetDescribeSubscribersForNotification)[keyof typeof XAmzTargetDescribeSubscribersForNotification]
  | (string & {});

export const xAmzTargetDescribeSubscribersForNotificationSchema: EnumSchema<XAmzTargetDescribeSubscribersForNotification> =
  s.enumOf<XAmzTargetDescribeSubscribersForNotification>(XAmzTargetDescribeSubscribersForNotification);
