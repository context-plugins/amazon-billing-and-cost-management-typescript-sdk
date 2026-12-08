import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether this notification is in alarm. If a budget notification is in the ALARM state,
 * you passed the set threshold for the budget.
 */
export const NotificationState = {
  Ok: "OK",
  Alarm: "ALARM",
} as const;
export type NotificationState = (typeof NotificationState)[keyof typeof NotificationState] | (string & {});

export const notificationStateSchema: EnumSchema<NotificationState> =
  s.enumOf<NotificationState>(NotificationState);
