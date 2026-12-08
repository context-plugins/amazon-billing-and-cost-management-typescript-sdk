import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type UpdateNotificationRequest = {
  /** The accountId that is associated with the budget whose notification you want to update. */
  accountId: string;
  /** The name of the budget whose notification you want to update. */
  budgetName: string;
  oldNotification: Notification;
  newNotification: Notification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNotificationRequestSchema: Schema<UpdateNotificationRequest> =
  s.object<UpdateNotificationRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      oldNotification: notificationSchema,
      newNotification: notificationSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        oldNotification: "OldNotification",
        newNotification: "NewNotification",
      },
    },
    { additionalProperties: s.json() },
  );
