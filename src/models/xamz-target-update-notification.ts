import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNotification = {
  AwsBudgetServiceGatewayUpdateNotification: "AWSBudgetServiceGateway.UpdateNotification",
} as const;
export type XAmzTargetUpdateNotification =
  | (typeof XAmzTargetUpdateNotification)[keyof typeof XAmzTargetUpdateNotification]
  | (string & {});

export const xAmzTargetUpdateNotificationSchema: EnumSchema<XAmzTargetUpdateNotification> =
  s.enumOf<XAmzTargetUpdateNotification>(XAmzTargetUpdateNotification);
