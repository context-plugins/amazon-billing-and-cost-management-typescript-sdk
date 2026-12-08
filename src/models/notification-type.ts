import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NotificationType = {
  Actual: "ACTUAL",
  Forecasted: "FORECASTED",
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType] | (string & {});

export const notificationTypeSchema: EnumSchema<NotificationType> =
  s.enumOf<NotificationType>(NotificationType);
