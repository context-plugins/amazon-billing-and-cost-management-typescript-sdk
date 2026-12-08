import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the notification is for how much you have spent (ACTUAL) or for how much that
 * you're forecasted to spend (FORECASTED).
 */
export const NotificationTypeNotification = {
  Actual: "ACTUAL",
  Forecasted: "FORECASTED",
} as const;
export type NotificationTypeNotification =
  | (typeof NotificationTypeNotification)[keyof typeof NotificationTypeNotification]
  | (string & {});

export const notificationTypeNotificationSchema: EnumSchema<NotificationTypeNotification> =
  s.enumOf<NotificationTypeNotification>(NotificationTypeNotification);
