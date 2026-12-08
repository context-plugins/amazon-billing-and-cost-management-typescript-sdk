import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteNotification = {
  AwsBudgetServiceGatewayDeleteNotification: "AWSBudgetServiceGateway.DeleteNotification",
} as const;
export type XAmzTargetDeleteNotification =
  | (typeof XAmzTargetDeleteNotification)[keyof typeof XAmzTargetDeleteNotification]
  | (string & {});

export const xAmzTargetDeleteNotificationSchema: EnumSchema<XAmzTargetDeleteNotification> =
  s.enumOf<XAmzTargetDeleteNotification>(XAmzTargetDeleteNotification);
