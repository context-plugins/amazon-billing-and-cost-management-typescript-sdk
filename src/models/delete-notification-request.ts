import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type DeleteNotificationRequest = {
  /** The accountId that is associated with the budget whose notification you want to delete. */
  accountId: string;
  /** The name of the budget whose notification you want to delete. */
  budgetName: string;
  notification: Notification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNotificationRequestSchema: Schema<DeleteNotificationRequest> =
  s.object<DeleteNotificationRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notification: notificationSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notification: "Notification",
      },
    },
    { additionalProperties: s.json() },
  );
